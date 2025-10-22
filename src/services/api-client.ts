import axios from "axios";

export default axios.create({
  baseURL: "https://api.rawg.io/api/",
  params: {
    key: "382ecdbc7d654d7a8de6aad707cb795d",
  },
});
