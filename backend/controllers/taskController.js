const db = require("../config/db");

// ======================
// ✅ CREATE TASK
// ======================
exports.createTask = (req, res) => {
  const { title, description } = req.body;
  const organizationId = req.user.organizationId;
  const userId = req.user.userId;

  db.query(
    "INSERT INTO tasks (title, description, organization_id, created_by) VALUES (?,?,?,?)",
    [title, description, organizationId, userId],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        msg: "Task created successfully",
        taskId: result.insertId,
      });
    }
  );
};

// ======================
// ✅ GET TASKS (TENANT SAFE)
// ======================
exports.getTasks = (req, res) => {
  const organizationId = req.user.organizationId;

  db.query(
    "SELECT * FROM tasks WHERE organization_id = ?",
    [organizationId],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json(result);
    }
  );
};

// ======================
// ✅ UPDATE TASK
// ======================
exports.updateTask = (req, res) => {
  const { id } = req.params;
  const { title, description } = req.body;
  const organizationId = req.user.organizationId;

  db.query(
    "UPDATE tasks SET title=?, description=? WHERE id=? AND organization_id=?",
    [title, description, id, organizationId],
    (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.affectedRows === 0) {
        return res.status(404).json({ msg: "Task not found" });
      }

      res.json({ msg: "Task updated successfully" });
    }
  );
};

// ======================
// ✅ DELETE TASK
// ======================
exports.deleteTask = (req, res) => {
  const { id } = req.params;
  const organizationId = req.user.organizationId;

  db.query(
    "DELETE FROM tasks WHERE id=? AND organization_id=?",
    [id, organizationId],
    (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.affectedRows === 0) {
        return res.status(404).json({ msg: "Task not found" });
      }

      res.json({ msg: "Task deleted successfully" });
    }
  );
};