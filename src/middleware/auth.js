import jwt from "jsonwebtoken";

const auth = (req, res, next) => {
  const { token } = req.headers;

  if (!token) {
    return res.json({ message: "Token required" });
  }

  jwt.verify(token, "route", (err, decoded) => {
    if (err) {
      return res.json({ message: "Invalid token" });
    }

    req.userId = decoded.userId;

    next();
  });
};

export default auth;