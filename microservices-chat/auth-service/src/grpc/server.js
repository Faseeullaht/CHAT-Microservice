const grpc = require("@grpc/grpc-js");
const protoLoader = require("@grpc/proto-loader");
const path = require("path");
const { verifyToken } = require("../utils/jwt");

const PROTO_PATH = path.join(__dirname, "auth.proto");

const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
});

const authProto = grpc.loadPackageDefinition(packageDefinition).auth;

/**
 * gRPC ValidateToken implementation
 */
function validateToken(call, callback) {
  try {
    const { token } = call.request;

    if (!token) {
      return callback(null, { valid: false });
    }

    const decoded = verifyToken(token);

    return callback(null, {
      valid: true,
      userId: decoded.userId,
    });
  } catch (error) {
    return callback(null, { valid: false });
  }
}

/**
 * Start gRPC server
 */
function startGrpcServer() {
  const server = new grpc.Server();

  server.addService(authProto.AuthService.service, {
    ValidateToken: validateToken,
  });

  const GRPC_PORT = "0.0.0.0:50051";

  server.bindAsync(GRPC_PORT, grpc.ServerCredentials.createInsecure(), () => {
    console.log("gRPC Auth Service running on port 50051");
    server.start();
  });
}

module.exports = startGrpcServer;
