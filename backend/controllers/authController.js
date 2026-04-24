const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = (req, res) => {
  const { name, email, password, role, organization_id } = req.body;

  const hashed = bcrypt.hashSync(password, 10);

  db.query(
    "INSERT INTO users (name,email,password,role,organization_id) VALUES (?,?,?,?,?)",
    [name, email, hashed, role, organization_id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ msg: "User registered" });
    }
  );
};

exports.login = (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email=?",
    [email],
    async (err, results) => {
      if (results.length === 0)
        return res.status(400).json({ msg: "User not found" });

      const user = results[0];
      const valid = await bcrypt.compare(password, user.password);

      if (!valid)
        return res.status(400).json({ msg: "Invalid password" });

      const token = jwt.sign(
        {
          userId: user.id,
          role: user.role,
          organizationId: user.organization_id,
        },
        process.env.JWT_SECRET
      );

      res.json({ token });
    }
  );
};