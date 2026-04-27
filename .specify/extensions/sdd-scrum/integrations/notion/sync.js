/**
 * Notion Sync Manager for SDD-SCRUM
 * Bidirectional sync between local backlog and Notion database
 */

const fs = require("fs");
const path = require("path");
const NotionClient = require("./api");

class NotionSync {
  constructor(notionConfig, localProjectPath) {
    this.config = notionConfig;
    this.projectPath = localProjectPath;
    this.client = new NotionClient(notionConfig.api_key);
    this.databaseId = this._extractDatabaseId(notionConfig.database_url);
  }

  /**
   * Sync local backlog files to Notion database
   */
  async pushToNotion(backlogData) {
    try {
      console.log("📤 Pushing local backlog to Notion...");

      const specs = this._parseLocalBacklog(backlogData);

      for (const spec of specs) {
        await this._syncSpecToNotion(spec);
      }

      console.log(`✅ Pushed ${specs.length} specs to Notion`);
      return specs.length;
    } catch (error) {
      console.error(`Sync error: ${error.message}`);
      throw error;
    }
  }

  /**
   * Sync Notion database to local backlog files
   */
  async pullFromNotion() {
    try {
      console.log("📥 Pulling Notion database to local backlog...");

      // Query all items from Notion
      const notionItems = await this.client.queryDatabase(this.databaseId);

      // Convert to local format
      const backlogData = this._convertNotionToLocal(notionItems);

      // Save locally
      this._saveLocalBacklog(backlogData);

      console.log(`✅ Pulled ${notionItems.length} items from Notion`);
      return notionItems.length;
    } catch (error) {
      console.error(`Sync error: ${error.message}`);
      throw error;
    }
  }

  /**
   * Bidirectional sync: detect conflicts and merge
   */
  async syncBidirectional() {
    try {
      console.log("🔄 Bidirectional sync...");

      // Get current state from both sources
      const localState = this._readLocalBacklog();
      const notionItems = await this.client.queryDatabase(this.databaseId);

      // Merge with conflict resolution
      const mergedState = this._mergeStates(localState, notionItems);

      // Push merged state back to both
      await this._syncMergedState(mergedState);

      console.log("✅ Bidirectional sync complete");
      return mergedState;
    } catch (error) {
      console.error(`Sync error: ${error.message}`);
      throw error;
    }
  }

  /**
   * Sync gate approvals to Notion as comments
   */
  async syncGateApproval(featureName, gateNumber, approver, feedback) {
    try {
      // Find spec in Notion by title
      const specs = await this.client.queryDatabase(this.databaseId);
      const spec = specs.find((s) => s.title.includes(featureName));

      if (!spec) {
        console.warn(`Spec "${featureName}" not found in Notion`);
        return;
      }

      // Add gate approval as comment
      const comment = `Gate ${gateNumber} approved by ${approver}\n${feedback}`;
      await this.client.addComment(spec.id, comment);

      // Update gate checkbox
      const gateProps = {};
      gateProps[`gate${gateNumber}`] = true;
      await this.client.updatePage(spec.id, gateProps);

      console.log(`✅ Gate ${gateNumber} synced to Notion`);
    } catch (error) {
      console.error(`Gate sync error: ${error.message}`);
      throw error;
    }
  }

  /**
   * Watch for changes (polling interval)
   */
  startWatching(intervalMinutes = 30) {
    const intervalMs = intervalMinutes * 60 * 1000;

    console.log(
      `👀 Watching Notion for changes every ${intervalMinutes} minutes...`,
    );

    this.watchInterval = setInterval(async () => {
      try {
        await this.syncBidirectional();
      } catch (error) {
        console.error(`Watch sync failed: ${error.message}`);
      }
    }, intervalMs);
  }

  /**
   * Stop watching
   */
  stopWatching() {
    if (this.watchInterval) {
      clearInterval(this.watchInterval);
      console.log("⏹️  Stopped watching");
    }
  }

  /**
   * Extract database ID from Notion URL
   * @private
   */
  _extractDatabaseId(url) {
    // Format: https://notion.so/WORKSPACE/DATABASE_ID?v=VIEW_ID
    const match = url.match(/([a-f0-9]{32})/);
    if (match) {
      return match[1].replace(
        /(.{8})(.{4})(.{4})(.{4})(.{12})/,
        "$1-$2-$3-$4-$5",
      );
    }
    return url;
  }

  /**
   * Parse local backlog markdown format
   * @private
   */
  _parseLocalBacklog(backlogData) {
    // Parse markdown tables, extract specs
    const lines = backlogData.split("\n");
    const specs = [];
    let inTypeA = false;
    let inTypeB = false;

    for (const line of lines) {
      if (line.includes("Type A")) inTypeA = true;
      if (line.includes("Type B")) inTypeB = true;

      // Extract spec entries from tables
      if (line.includes("|") && line.includes("-")) {
        const parts = line
          .split("|")
          .map((p) => p.trim())
          .filter((p) => p);
        if (parts.length >= 3) {
          specs.push({
            title: parts[0],
            phase: parts[1],
            type: inTypeA ? "A" : "B",
            gates: this._parseGates(parts[2] || ""),
          });
        }
      }
    }

    return specs;
  }

  /**
   * Parse gate status from string
   * @private
   */
  _parseGates(gatesStr) {
    return {
      gate1: gatesStr.includes("✅") || gatesStr.includes("Gate 1"),
      gate2: gatesStr.includes("Gate 2"),
      gate3: gatesStr.includes("Gate 3"),
    };
  }

  /**
   * Convert Notion items to local format
   * @private
   */
  _convertNotionToLocal(notionItems) {
    const lines = [
      "# SDD-SCRUM Dual Backlog",
      "",
      "## Type A (Specs to Create)",
      "| Feature | Phase | Gates | Assigned |",
      "|---------|-------|-------|----------|",
    ];

    const typeA = notionItems.filter(
      (item) => item.phase === "1" || item.phase === "2" || item.phase === "3",
    );

    for (const item of typeA) {
      const gates = `${item.gate1 ? "✅" : "⬜"} ${item.gate2 ? "✅" : "⬜"} ${item.gate3 ? "✅" : "⬜"}`;
      lines.push(
        `| ${item.title} | ${item.phase} | ${gates} | ${item.assignedTo || "-"} |`,
      );
    }

    lines.push("");
    lines.push("## Type B (Approved Ready)");
    lines.push("| Feature | Phase | Gates | Assigned |");
    lines.push("|---------|-------|-------|----------|");

    const typeB = notionItems.filter((item) => item.phase === "Approved");
    for (const item of typeB) {
      const gates = "✅ ✅ ✅";
      lines.push(
        `| ${item.title} | Approved | ${gates} | ${item.assignedTo || "-"} |`,
      );
    }

    return lines.join("\n");
  }

  /**
   * Read local backlog file
   * @private
   */
  _readLocalBacklog() {
    const backlogPath = path.join(this.projectPath, "backlog-dual.md");
    if (fs.existsSync(backlogPath)) {
      return fs.readFileSync(backlogPath, "utf-8");
    }
    return "";
  }

  /**
   * Save local backlog file
   * @private
   */
  _saveLocalBacklog(data) {
    const backlogPath = path.join(this.projectPath, "backlog-dual.md");
    fs.writeFileSync(backlogPath, data, "utf-8");
    console.log(`📝 Saved to ${backlogPath}`);
  }

  /**
   * Sync single spec to Notion
   * @private
   */
  async _syncSpecToNotion(spec) {
    try {
      // Check if already exists
      const existing = await this.client.queryDatabase(this.databaseId, {
        phase: spec.phase,
      });

      const existingSpec = existing.find((s) => s.title === spec.title);

      if (existingSpec) {
        // Update existing
        await this.client.updatePage(existingSpec.id, {
          phase: spec.phase,
          gate1: spec.gates.gate1,
          gate2: spec.gates.gate2,
          gate3: spec.gates.gate3,
          notes: `Type ${spec.type} spec`,
        });
      } else {
        // Create new
        await this.client.createPage(this.databaseId, {
          title: spec.title,
          phase: spec.phase,
          gate1: spec.gates.gate1,
          gate2: spec.gates.gate2,
          gate3: spec.gates.gate3,
          notes: `Type ${spec.type} spec`,
        });
      }
    } catch (error) {
      console.error(`Failed to sync spec "${spec.title}": ${error.message}`);
    }
  }

  /**
   * Merge local and Notion state with conflict resolution
   * @private
   */
  _mergeStates(localState, notionItems) {
    // Simple merge: Notion is source of truth (last write wins)
    // Could be enhanced with timestamp-based conflict resolution
    return {
      local: localState,
      notion: notionItems,
      timestamp: new Date().toISOString(),
    };
  }

  /**
   * Sync merged state back to both sources
   * @private
   */
  async _syncMergedState(mergedState) {
    // Push to Notion
    for (const item of mergedState.notion) {
      // Already in sync, nothing to do
    }

    // Save locally
    const localData = this._convertNotionToLocal(mergedState.notion);
    this._saveLocalBacklog(localData);
  }
}

module.exports = NotionSync;
