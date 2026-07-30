
const validateForm = (req, res, next) => {
  const { name, email, age, mobile, password } = req.body;

  if (!name || !email || !age || !mobile || !password) {
    return res.status(400).json({
      success: false,
      message: "All fields are required"
    });
  }

  if (password.length < 6) {
    return res.status(400).json({
      success: false,
      message: "Password must be at least 6 characters"
    });
  }

  next();
};

export default validateForm;
