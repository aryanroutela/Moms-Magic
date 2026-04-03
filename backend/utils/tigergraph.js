import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const { TIGERGRAPH_HOST, TIGERGRAPH_GRAPHNAME, TIGERGRAPH_TOKEN } = process.env;

const tgClient = axios.create({
  baseURL: `${TIGERGRAPH_HOST}/restpp/graph/${TIGERGRAPH_GRAPHNAME}`,
  headers: {
    Authorization: `Bearer ${TIGERGRAPH_TOKEN}`,
    "Content-Type": "application/json",
  },
});

export const tgQuery = async (queryName, params = {}) => {
  try {
    const response = await axios.get(`${TIGERGRAPH_HOST}/restpp/query/${TIGERGRAPH_GRAPHNAME}/${queryName}`, {
      headers: { Authorization: `Bearer ${TIGERGRAPH_TOKEN}` },
      params,
    });
    return response.data.results;
  } catch (error) {
    console.error(`TigerGraph Query Error (${queryName}):`, error?.response?.data || error.message);
    throw error;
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
    const response = await tgClient.post("/vertices", payload);
    return response.data;
  } catch (error) {
    console.error("TigerGraph Upsert Error:", error?.response?.data || error.message);
    throw error;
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
    const response = await tgClient.post("/edges", payload);
    return response.data;
  } catch (error) {
    console.error("TigerGraph Edge Error:", error?.response?.data || error.message);
    throw error;
  }
};

export default tgClient;
