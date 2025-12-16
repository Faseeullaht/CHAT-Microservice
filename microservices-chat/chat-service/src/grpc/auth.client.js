const grpc = require("@grpc/grpc-js");
const protoLoader = require("@grpc/proto-loader");
const path = require("path");

const PROTO_PATH = path.join(__dirname, "auth.proto");

const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
});

const authProto = grpc.loadPackageDefinition(packageDefinition).auth;

const client = new authProto.AuthService(
  process.env.AUTH_GRPC_URL,
  grpc.credentials.createInsecure()
);

exports.validateToken = (token) => {
  return new Promise((resolve) => {
    console.log("Calling gRPC Auth with token:", token);
    console.log("AUTH_GRPC_URL =", process.env.AUTH_GRPC_URL);

    client.ValidateToken({ token }, (err, response) => {
      if (err) {
        console.error("gRPC ERROR:", err);
        return resolve(null);
      }

      console.log("gRPC RESPONSE:", response);

      if (!response.valid) return resolve(null);
      resolve(response.userId);
    });
  });
};

console.log("AUTH_GRPC_URL =", process.env.AUTH_GRPC_URL);
