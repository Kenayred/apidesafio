import { pool } from "../db.js";

export const getUsuarios = async (req, res) => {
  try {
    const [result] = await pool.query("SELECT * FROM usuarios");
    res.json(result);
  } catch (error) {
    return res.status(500).json({ message: "Algo salio mallll" });
  }
};

export const postUsuarios = async (req, res) => {
  try {
    const { nombre, correo, clave, rol } = req.body;

    // 1. Consultamos el último ID en la base de datos
    const [result] = await pool.query(
      "SELECT MAX(id) AS last_id FROM usuarios"
    );

    console.log(req.body);

    // 2. Obtenemos el último ID y lo incrementamos
    const lastId = result[0].last_id || 0; // Si no hay productos, el último ID será 0
    const newId = lastId + 1; // Calculamos el nuevo ID

    // 3. Insertamos el nuevo producto con el ID incrementado
    const [insertResult] = await pool.query(
      "INSERT INTO usuarios (id, nombre, correo, clave, rol) VALUES (?, ?, ?, ?, ?)",
      [newId, nombre, correo, clave, rol]
    );

    // 4. Verificamos si la inserción fue exitosa
    if (insertResult.affectedRows > 0) {
      res.json({ message: "Usuario Agregado", id: newId });
    } else {
      res.status(404).json({ message: "No se ingresó el usuario" });
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Algo salió mal" });
  }
};

export const putUsuarios = async (req, res) => {
  try {
    const { id } = req.params; // Obtener el ID del producto desde los parámetros de la URL
    const { name, description, price_cost, price_sale, quantity, image } =
      req.body;

    // Actualizar el producto en la base de datos
    const [result] = await pool.query(
      "UPDATE productos SET nombre = ?, descripcion = ?, precio_costo = ?, precio_venta = ?, cantidad = ?, fotografia = ? WHERE id = ?",
      [name, description, price_cost, price_sale, quantity, image, id]
    );

    // Verificar si se actualizó algún registro
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Producto no encontrado" });
    }
    res.json({ message: "Producto actualizado" });
  } catch (error) {
    return res.status(500).json({ message: "Algo salió mal" });
  }
};

export const deleteUsuarios = async (req, res) => {
  try {
    const { id } = req.params; // Obtener el ID del producto desde los parámetros de la URL

    // Eliminar el producto de la base de datos
    const [result] = await pool.query("DELETE FROM productos WHERE id = ?", [
      id,
    ]);

    // Verificar si se eliminó algún registro
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Producto no encontrado" });
    }
    res.json({ message: "Producto eliminado" });
  } catch (error) {
    return res.status(500).json({ message: "Algo salió mal" });
  }
};

export const getRecursos = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM recursos");
    if (rows.length <= 0) {
      return res.status(404).json({ message: "No hay recursos registrados" });
    }
    res.json({ recursos: rows });
  } catch (error) {
    return res.status(500).json({ message: "Algo salio mal" });
  }
};

export const getRecursosId = async (req, res) => {
  try {
    const { id } = req.params; // Obtener el ID del recurso desde los parámetros de la URL
    const [rows] = await pool.query("SELECT * FROM recursos where id=?", [id]);
    if (rows.length <= 0) {
      return res.status(404).json({ message: "No hay recursos registrados" });
    }
    res.json({ recursos: rows });
  } catch (error) {
    return res.status(500).json({ message: "Algo salio mal" });
  }
};

export const postProductos_version_001 = async (req, res) => {
  try {
    const { name, description, price_cost, price_sale, quantity, image } =
      req.body;
    const [rows] = await pool.query(
      "INSERT INTO productos (nombre,descripcion,precio_costo,precio_venta,cantidad,fotografia) VALUES (?,?,?,?,?,?)",
      [name, description, price_cost, price_sale, quantity, image]
    );
    if (rows.length <= 0) {
      return res.status(404).json({ message: "No se ingreso el producto" });
    }
    res.json({ message: "Producto Agregado" });
  } catch (error) {
    return res.status(500).json({ message: "Algo salio mal" });
  }
};

export const postRecursos = async (req, res) => {
  try {
    const { titulo, descripcion, categoria, enlace, imagen, autor } = req.body;

    console.log(req.body);

    if (!titulo || !descripcion || !categoria || !enlace || !autor) {
      return res.status(400).json({ message: "Faltan campos obligatorios" });
    }

    const [result] = await pool.query(
      "SELECT MAX(id) AS last_id FROM recursos"
    );
    const lastId = result[0].last_id || 0;
    const newId = lastId + 1;

    const fecha = new Date().toISOString().split("T")[0];

    const [insertResult] = await pool.query(
      "INSERT INTO recursos (id, titulo, descripcion, categoria, enlace, imagen, autor, fecha) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
      [newId, titulo, descripcion, categoria, enlace, imagen, autor, fecha]
    );

    if (insertResult.affectedRows > 0) {
      res.json({ message: "Recurso agregado exitosamente", id: newId });
    } else {
      res.status(500).json({ message: "No se pudo agregar el recurso" });
    }
  } catch (error) {
    console.error("Error en postRecursos:", error);
    return res.status(500).json({
      message: "Error interno del servidor",
      error: error.message,
    });
  }
};

export const putRecursos = async (req, res) => {
  try {
    const { id } = req.params; // Obtener el ID del recurso desde los parámetros de la URL
    const { titulo, descripcion, categoria, enlace, imagen, autor, fecha } =
      req.body;

    // Actualizar el recurso en la base de datos
    const [result] = await pool.query(
      "UPDATE recursos SET titulo = ?, descripcion = ?, categoria = ?, enlace = ?, imagen = ?, autor = ?, fecha = ? WHERE id = ?",
      [titulo, descripcion, categoria, enlace, imagen, autor, fecha, id]
    );

    // Verificar si se actualizó algún registro
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Recurso no encontrado" });
    }
    res.json({ message: "Recurso actualizado" });
  } catch (error) {
    return res.status(500).json({ message: "Algo salió mal" });
  }
};

export const deleteRecursos = async (req, res) => {
  try {
    const { id } = req.params; // Obtener el ID del recurso desde los parámetros de la URL

    // Eliminar el recurso de la base de datos
    const [result] = await pool.query("DELETE FROM recursos WHERE id = ?", [
      id,
    ]);

    // Verificar si se eliminó algún registro
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Recurso no encontrado" });
    }
    res.json({ message: "Recurso eliminado" });
  } catch (error) {
    return res.status(500).json({ message: "Algo salió mal" });
  }
};

// Controlador de usuarios (Node + Express)
export const loginUsuario = async (req, res) => {
  const { username, password } = req.body;

  try {
    console.log(req.body);
    console.log("NUEVO LOGIN");
    const [rows] = await pool.query(
      "SELECT * FROM usuarios WHERE nombre = ? AND clave = ?",
      [username, password]
    );

    console.log(rows);

    if (rows.length > 0) {
      const usuario = rows[0];
      res.json({
        message: "Encontrado",
        usuario: usuario,
      });
    } else {
      res.json({ message: "No encontrado" });
    }
  } catch (error) {
    console.error("Error en login:", error);
    res.status(500).json({ message: "Error del servidor" });
  }
};

export const getUsuario = async (req, res) => {
  try {
    const { id } = req.body;

    if (!id) {
      return res.status(400).json({ message: "Falta el parámetro 'id'" });
    }

    console.log("🔎 Buscando usuario con id:", id);

    const [rows] = await pool.query("SELECT * FROM usuarios WHERE id = ?", [
      id,
    ]);

    if (rows.length === 0) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    const usuario = rows[0];
    console.log("✅ Usuario encontrado:", usuario);

    res.status(200).json({
      message: "Encontrado",
      usuario,
    });
  } catch (error) {
    console.error("❌ Error en getUsuario:", error);
    res.status(500).json({ message: "Error del servidor" });
  }
};
