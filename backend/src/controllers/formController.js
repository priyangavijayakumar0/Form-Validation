import Form from "../models/Form.js";


export const submitForm = async (req, res) => {
  try {
    const { name, email, age, mobile, password } = req.body;

    
    if (!name || !email || !age || !mobile || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

  
    const existingUser = await Form.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already exists",
      });
    }

    
    const form = await Form.create({
      name,
      email,
      age,
      mobile,
      password,
    });

    res.status(201).json({
      success: true,
      message: "Successfully completed",
      data: form,
    });
  } catch (error) {
    console.error("CREATE ERROR:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};


export const getAllForms = async (req, res) => {
  try {
    const forms = await Form.find();
    res.status(200).json({
      success: true,
      count: forms.length,
      data: forms,
    });
  } catch (error) {
    console.error("GET ALL ERROR:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getFormById = async (req, res) => {
  try {
    const form = await Form.findById(req.params.id);

    if (!form) {
      return res.status(404).json({
        success: false,
        message: "Form not found",
      });
    }

    res.status(200).json({
      success: true,
      data: form,
    });
  } catch (error) {
    console.error("GET BY ID ERROR:", error);
    res.status(400).json({ message: "Invalid ID" });
  }
};


export const updateForm = async (req, res) => {
  try {
    const updatedForm = await Form.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedForm) {
      return res.status(404).json({
        success: false,
        message: "Form not found",
      });
    }

    res.status(200).json({
      success: true,
      data: updatedForm,
    });
  } catch (error) {
    console.error("UPDATE ERROR:", error);
    res.status(400).json({ message: "Invalid ID or data" });
  }
};

export const deleteForm = async (req, res) => {
  try {
    const deletedForm = await Form.findByIdAndDelete(req.params.id);

    if (!deletedForm) {
      return res.status(404).json({
        success: false,
        message: "Form not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Form deleted successfully",
    });
  } catch (error) {
    console.error("DELETE ERROR:", error);
    res.status(400).json({ message: "Invalid ID" });
  }
};
