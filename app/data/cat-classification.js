const catClassification = {
  slug: "cat-classification",
  title: "Cat Breed Classification Using EfficientNet-B4",
  category: "Machine Learning",

  shortDescription:
    "An image classification project using Convolutional Neural Network and EfficientNet-B4 to identify cat breeds.",

  overview: {
    description:
      "This project implements a Convolutional Neural Network using the EfficientNet-B4 architecture to classify cat breeds based on digital images.",

    objectives: [
      "Develop an image classification model.",
      "Implement transfer learning using EfficientNet-B4.",
      "Train the model using a cat breed image dataset.",
      "Evaluate model performance using classification metrics.",
    ],
  },

  dataset: {
    name: "CatBreedsRefined-v2",
    source: "Kaggle - doctrinek/catbreedsrefined-7k",
    totalImages: 7393,
    numberOfClasses: 20,
    imageSize: "380 x 380 pixels",

    split: {
      training: "70%",
      validation: "15%",
      testing: "15%",
    },
  },

  preprocessing: [
    "Load and organize image datasets.",
    "Resize images to 380 x 380 pixels.",
    "Apply EfficientNet preprocessing.",
    "Separate data into training, validation, and testing sets.",
  ],

  augmentation: [
    "Rotation",
    "Width shift",
    "Height shift",
    "Shear transformation",
    "Zoom",
    "Horizontal flipping",
  ],

  modelArchitecture: {
    name: "EfficientNet-B4",
    baseModel: "ImageNet pretrained weights",

    classificationHead: [
      "Global Average Pooling 2D",
      "Batch Normalization",
      "Dropout (0.4)",
      "Dense (512 neurons, ReLU)",
      "Dropout (0.3)",
      "Dense (20 classes, Softmax)",
    ],

    trainingStrategy: [
      "Transfer learning",
      "Fine-tuning",
      "Adam optimizer",
      "Categorical crossentropy loss",
    ],
  },

  training: [
    "Load pretrained EfficientNet-B4 weights.",
    "Train the classification head.",
    "Fine-tune selected layers of the model.",
    "Monitor training and validation accuracy.",
    "Save the final trained model.",
  ],

  evaluation: {
    accuracy: "82.95% reported classification accuracy",
    precision: "83.08% weighted precision",
    recall: "82.95% weighted recall",
    f1Score: "82.72% weighted F1-score",

    confusionMatrix: "/projects/cat-classification/confusion-matrix.png",

    metrics: [
      "Accuracy",
      "Precision",
      "Recall",
      "F1-score",
      "Confusion Matrix",
    ],
  },

  visualizations: [
    {
      src: "/projects/cat-classification/accuracy.png",
      alt: "Training and Validation Accuracy",
      caption: "Training and validation accuracy.",
    },
    {
      src: "/projects/cat-classification/loss.png",
      alt: "Training and Validation Loss",
      caption: "Training and validation loss.",
    },
    {
      src: "/projects/cat-classification/confusion-matrix.png",
      alt: "Confusion Matrix",
      caption: "Model classification confusion matrix.",
    },
  ],

  tools: [
    "Python",
    "TensorFlow",
    "Keras",
    "EfficientNet-B4",
    "NumPy",
    "Pandas",
    "Google Colab",
  ],

  resources: {
    github: "",
    documentation: "",
    dashboard: "",
    demo: "predikcing.streamlit.app",
    other: "",
  },
};

export default catClassification;
