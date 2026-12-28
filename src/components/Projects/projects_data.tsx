import { Project } from "../../types/project";

const projectData: Project[] = [
  {
    id: 3,
    title: "Simple CNN",
    summary:
      "A convolutional neural network written in C++ that classifies handwritten digits from the MNIST dataset, all using the standard library.",
    text: "The model class constructor allows for different types of models to be created, giving full control over how it works. Implements many different optimizations such as a batch gradient option, a momentum/velocity option, learning rate decay, and randomized pixel dropout. A simple JavaScript backend connects the C++ components to the frontend, which is written in TypeScript using React. Great project to learn about the basic algorithms behind modern MLP and convolutional models.",
    tech: ["C++", "TypeScript", "React"],
    link: "https://github.com/jackdzi/SimpleCNN",
    image: "/cnn.jpg",
  },
  {
    id: 4,
    title: "Feederizer",
    summary:
      "An RSS feed aggregator written in Go, with a backend deployable through Docker and a terminal UI for viewing the feeds.",
    text: "The backend handles API calls and interacts with a SQLite database. The UI is easily configurable through a TOML file, and can concurrently run a server process if one is not deployed through Docker. The UI component is written using Bubble Tea, a library inspired by Elm, which I really enjoyed using as I learned a lot about program design and functional programming.",
    tech: ["Go", "Bubble Tea", "SQLite", "Docker"],
    link: "https://github.com/jackdzi/feederizer",
    image: "/rss.jpg",
  },
  {
    id: 1,
    title: "CSV Analyzer",
    summary:
      "A data visualization application that converts text columns from a CSV file into embeddings using a transformer language model, then clusters similar rows.",
    text: "It clusters similar vectors (CSV rows) via K-means, then uses the UMAP algorithm to reduce the embeddings to two dimensions so they can be plotted. Users can explore rows within each cluster, showing how groupings contain related ideas. Uses a pre-trained Hugging Face model for text embedding, Flask for the backend, and React for the frontend. Currently trying to implement a way to find the most significant rows of a cluster in order to ease viewing for big datasets, probably using PCA.",
    tech: ["Python", "Flask", "Hugging Face", "React"],
    link: "https://github.com/jackdzi/CSVanalysis",
    image: "/csvanalyzer.jpg",
  },
];

export default projectData;
