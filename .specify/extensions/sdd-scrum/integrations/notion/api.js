/**
 * Notion API Client for SDD-SCRUM
 * Handles all Notion database operations (read/write specs, gates, backlog)
 */

const fetch = require("node-fetch");

class NotionClient {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.baseUrl = "https://api.notion.com/v1";
    this.headers = {
      Authorization: `Bearer ${apiKey}`,
      "Notion-Version": "2022-06-28",
      "Content-Type": "application/json",
    };
  }

  /**
   * Fetch a database by ID
   */
  async getDatabase(databaseId) {
    try {
      const response = await fetch(`${this.baseUrl}/databases/${databaseId}`, {
        headers: this.headers,
      });

      if (!response.ok) {
        throw new Error(
          `Notion API error: ${response.status} ${response.statusText}`,
        );
      }

      return await response.json();
    } catch (error) {
      console.error(`Failed to fetch database: ${error.message}`);
      throw error;
    }
  }

  /**
   * Query database for all specs
   * Filter by Phase, Gates Passed, Assigned To
   */
  async queryDatabase(databaseId, filter = {}) {
    try {
      const queryBody = {
        sorts: [
          {
            property: "created_time",
            direction: "descending",
          },
        ],
      };

      // Add filters if provided
      if (Object.keys(filter).length > 0) {
        queryBody.filter = this._buildFilter(filter);
      }

      const response = await fetch(
        `${this.baseUrl}/databases/${databaseId}/query`,
        {
          method: "POST",
          headers: this.headers,
          body: JSON.stringify(queryBody),
        },
      );

      if (!response.ok) {
        throw new Error(`Notion API error: ${response.status}`);
      }

      const data = await response.json();
      return data.results.map((page) => this._parsePage(page));
    } catch (error) {
      console.error(`Failed to query database: ${error.message}`);
      throw error;
    }
  }

  /**
   * Get a specific page by ID
   */
  async getPage(pageId) {
    try {
      const response = await fetch(`${this.baseUrl}/pages/${pageId}`, {
        headers: this.headers,
      });

      if (!response.ok) {
        throw new Error(`Notion API error: ${response.status}`);
      }

      return this._parsePage(await response.json());
    } catch (error) {
      console.error(`Failed to fetch page: ${error.message}`);
      throw error;
    }
  }

  /**
   * Create a new page in database
   */
  async createPage(databaseId, properties) {
    try {
      const body = {
        parent: {
          database_id: databaseId,
        },
        properties: this._buildProperties(properties),
      };

      const response = await fetch(`${this.baseUrl}/pages`, {
        method: "POST",
        headers: this.headers,
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        throw new Error(`Notion API error: ${response.status}`);
      }

      return this._parsePage(await response.json());
    } catch (error) {
      console.error(`Failed to create page: ${error.message}`);
      throw error;
    }
  }

  /**
   * Update an existing page
   */
  async updatePage(pageId, properties) {
    try {
      const body = {
        properties: this._buildProperties(properties),
      };

      const response = await fetch(`${this.baseUrl}/pages/${pageId}`, {
        method: "PATCH",
        headers: this.headers,
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        throw new Error(`Notion API error: ${response.status}`);
      }

      return this._parsePage(await response.json());
    } catch (error) {
      console.error(`Failed to update page: ${error.message}`);
      throw error;
    }
  }

  /**
   * Get page content (blocks)
   */
  async getPageContent(pageId) {
    try {
      const response = await fetch(
        `${this.baseUrl}/blocks/${pageId}/children`,
        {
          headers: this.headers,
        },
      );

      if (!response.ok) {
        throw new Error(`Notion API error: ${response.status}`);
      }

      const data = await response.json();
      return data.results;
    } catch (error) {
      console.error(`Failed to fetch page content: ${error.message}`);
      throw error;
    }
  }

  /**
   * Add comment/note to page
   */
  async addComment(pageId, comment) {
    try {
      const body = {
        object: "comment",
        parent: {
          page_id: pageId,
        },
        rich_text: [
          {
            type: "text",
            text: {
              content: comment,
            },
          },
        ],
      };

      const response = await fetch(`${this.baseUrl}/comments`, {
        method: "POST",
        headers: this.headers,
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        throw new Error(`Notion API error: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error(`Failed to add comment: ${error.message}`);
      throw error;
    }
  }

  /**
   * Parse Notion page to extract properties
   * @private
   */
  _parsePage(page) {
    const properties = page.properties || {};

    return {
      id: page.id,
      title: this._extractText(properties.Title),
      phase: this._extractSelect(properties.Phase),
      gate1: this._extractCheckbox(
        properties["Gate 1"] || properties["Gates_Gate1"],
      ),
      gate2: this._extractCheckbox(
        properties["Gate 2"] || properties["Gates_Gate2"],
      ),
      gate3: this._extractCheckbox(
        properties["Gate 3"] || properties["Gates_Gate3"],
      ),
      complexity: this._extractSelect(properties.Complexity),
      assignedTo: this._extractPerson(properties["Assigned To"]),
      notes: this._extractText(properties.Notes),
      url: page.url,
      createdTime: page.created_time,
      lastEditedTime: page.last_edited_time,
    };
  }

  /**
   * Build Notion filter object
   * @private
   */
  _buildFilter(filter) {
    const conditions = [];

    if (filter.phase) {
      conditions.push({
        property: "Phase",
        select: {
          equals: filter.phase,
        },
      });
    }

    if (filter.assigned) {
      conditions.push({
        property: "Assigned To",
        people: {
          contains: filter.assigned,
        },
      });
    }

    if (filter.complexity) {
      conditions.push({
        property: "Complexity",
        select: {
          equals: filter.complexity,
        },
      });
    }

    return conditions.length === 1
      ? conditions[0]
      : {
          and: conditions,
        };
  }

  /**
   * Build Notion properties object
   * @private
   */
  _buildProperties(props) {
    const result = {};

    if (props.title) {
      result.Title = {
        title: [{ text: { content: props.title } }],
      };
    }

    if (props.phase) {
      result.Phase = {
        select: { name: props.phase },
      };
    }

    if (props.gate1 !== undefined) {
      result["Gate 1"] = { checkbox: props.gate1 };
    }
    if (props.gate2 !== undefined) {
      result["Gate 2"] = { checkbox: props.gate2 };
    }
    if (props.gate3 !== undefined) {
      result["Gate 3"] = { checkbox: props.gate3 };
    }

    if (props.complexity) {
      result.Complexity = {
        select: { name: props.complexity },
      };
    }

    if (props.notes) {
      result.Notes = {
        rich_text: [{ text: { content: props.notes } }],
      };
    }

    return result;
  }

  /**
   * Extract text from Notion rich_text
   * @private
   */
  _extractText(property) {
    if (!property) return "";

    if (property.type === "title") {
      return property.title?.map((t) => t.plain_text).join("") || "";
    }

    if (property.type === "rich_text") {
      return property.rich_text?.map((t) => t.plain_text).join("") || "";
    }

    return "";
  }

  /**
   * Extract select value
   * @private
   */
  _extractSelect(property) {
    if (!property || property.type !== "select") return null;
    return property.select?.name || null;
  }

  /**
   * Extract checkbox value
   * @private
   */
  _extractCheckbox(property) {
    if (!property || property.type !== "checkbox") return false;
    return property.checkbox || false;
  }

  /**
   * Extract person value
   * @private
   */
  _extractPerson(property) {
    if (!property || property.type !== "people") return null;
    const person = property.people?.[0];
    return person?.name || null;
  }
}

module.exports = NotionClient;
