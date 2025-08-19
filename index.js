const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

// Replace <your-mongodb-uri> with your MongoDB Atlas connection string
mongoose.connect("mongodb+srv://tushartiple18:24%40tushar@cluster0.dtnyje9.mongodb.net/formsDB?retryWrites=true&w=majority&appName=Cluster0", {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// Define Schemas & Models
const QuestionSchema = new mongoose.Schema({
  questionText: String,
  type: String, // 'text' or 'choice'
  options: [String]
});
const FormSchema = new mongoose.Schema({
  title: String,
  questions: [QuestionSchema]
});
const ResponseSchema = new mongoose.Schema({
  formId: String,
  answers: [mongoose.Schema.Types.Mixed]
});

const Form = mongoose.model('Form', FormSchema);
const Response = mongoose.model('Response', ResponseSchema);

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Routes

app.post('/api/forms', async (req, res) => {
  const form = new Form(req.body);
  await form.save();
  res.json(form);
});

app.get('/api/forms', async (req, res) => {
  const forms = await Form.find();
  res.json(forms);
});

app.get('/api/forms/:id', async (req, res) => {
  const form = await Form.findById(req.params.id);
  res.json(form);
});

app.post('/api/forms/:id/responses', async (req, res) => {
  const response = new Response({
    formId: req.params.id,
    answers: req.body.answers
  });
  await response.save();
  res.json(response);
});

app.get('/api/forms/:id/responses', async (req, res) => {
  const responses = await Response.find({ formId: req.params.id });
  res.json(responses);
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
