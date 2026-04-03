import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const { TIGERGRAPH_HOST, TIGERGRAPH_GRAPHNAME } = process.env;
const TIGERGRAPH_TOKEN = (process.env.TIGERGRAPH_TOKEN || "").trim().replace(/['"]/g, "");

// Using explicit axios calls instead of an axios instance to avoid any URL concatenation issues

export const tgQuery = async (queryName, params = {}) => {
  try {
    const response = await axios.get(`${TIGERGRAPH_HOST}/restpp/query/${TIGERGRAPH_GRAPHNAME}/${queryName}`, {
      headers: { Authorization: `TigerGraph ${TIGERGRAPH_TOKEN}` },
      params,
    });
    return response.data.results;
  } catch (error) {
    console.error(`TigerGraph Query Error (${queryName}):`, error.response?.data?.message || error.message);
    if (error.response?.data) console.error(`Error Code:`, error.response.data.code);
    throw { message: error.response?.data?.message || "TigerGraph Query Failed", code: error.response?.data?.code || 500 };
  }
};

export const tgUpsertVertex = async (vertexType, vertexId, attributes) => {
  try {
    const payload = {
      vertices: {
        [vertexType]: {
          [vertexId]: attributes,
        },
      },
    };
    const response = await axios.post(
      `${TIGERGRAPH_HOST}/restpp/graph/${TIGERGRAPH_GRAPHNAME}`,
      payload,
      {
        headers: {
          Authorization: `TigerGraph ${TIGERGRAPH_TOKEN}`,
          "Content-Type": "application/json",
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("TigerGraph Upsert Error:", error.response?.data?.message || error.message);
    if (error.response?.data) console.error(`Error Code:`, error.response.data.code);
    throw { message: error.response?.data?.message || "TigerGraph Upsert Failed", code: error.response?.data?.code || 500 };
  }
};

export const tgUpsertEdge = async (sourceType, sourceId, edgeType, targetType, targetId, attributes = {}) => {
  try {
    const payload = {
      edges: {
        [sourceType]: {
          [sourceId]: {
             [edgeType]: {
              [targetType]: {
                [targetId]: attributes,
              },
            },
          },
        },
      },
    };
    const response = await axios.post(
      `${TIGERGRAPH_HOST}/restpp/graph/${TIGERGRAPH_GRAPHNAME}`,
      payload,
      {
        headers: {
          Authorization: `TigerGraph ${TIGERGRAPH_TOKEN}`,
          "Content-Type": "application/json",
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("TigerGraph Edge Error:", error.response?.data?.message || error.message);
    if (error.response?.data) console.error(`Error Code:`, error.response.data.code);
    throw { message: error.response?.data?.message || "TigerGraph Edge Upsert Failed", code: error.response?.data?.code || 500 };
  }
};

