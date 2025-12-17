import axios from "axios";

export const WP_BASE_URL = "https://izraelinfo.com/wp-json/wp/v2";

export const wp = axios.create({
  baseURL: WP_BASE_URL,
  timeout: 15000,
});

export const wpEndpoints = {
  posts: "/posts",
  categories: "/categories",
  users: "/users",
};
