const UPSTREAM_HOST = "ntleaderboard.netlify.app";

export default {
  async fetch(request) {
    const target = new URL(request.url);
    target.protocol = "https:";
    target.hostname = UPSTREAM_HOST;
    target.port = "";

    return fetch(new Request(target, request));
  },
};
