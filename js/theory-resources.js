/* Curated long-form references surfaced in each lesson's theory guide. */
var THEORY_RESOURCES = globalThis.THEORY_RESOURCES || (globalThis.THEORY_RESOURCES = {});

Object.assign(THEORY_RESOURCES, {
  python: {
    title: 'Python and project organization',
    links: [
      {
        title: 'Python Tutorial: Modules',
        url: 'https://docs.python.org/3/tutorial/modules.html',
        description: 'Official guide to imports, module search paths, and packages.'
      },
      {
        title: 'Python Modules and Packages',
        url: 'https://realpython.com/python-modules-packages/',
        description: 'A practical walkthrough of creating, importing, and organizing modules.'
      },
      {
        title: 'Packaging Python Projects',
        url: 'https://packaging.python.org/en/latest/tutorials/packaging-projects/',
        description: 'See how a small Python project is laid out and packaged for reuse.'
      }
    ]
  },
  nlp: {
    title: 'NLP, embeddings, and recurrent networks',
    links: [
      {
        title: 'Hugging Face NLP Course',
        url: 'https://huggingface.co/learn/nlp-course/chapter1/1',
        description: 'Hands-on chapters about Transformers, tokenizers, datasets, and fine-tuning.'
      },
      {
        title: 'Google ML Crash Course: Embeddings',
        url: 'https://developers.google.com/machine-learning/crash-course/embeddings',
        description: 'Visual explanations of vector representations and embedding spaces.'
      },
      {
        title: 'Understanding LSTM Networks',
        url: 'https://colah.github.io/posts/2015-08-Understanding-LSTMs/',
        description: 'An illustrated explanation of recurrent networks and LSTM gates.'
      }
    ]
  },
  genai: {
    title: 'LLMs and GenAI application patterns',
    links: [
      {
        title: 'Hugging Face LLM Course',
        url: 'https://huggingface.co/learn/llm-course/chapter1/1',
        description: 'A practical, open course on Transformers, datasets, and language models.'
      },
      {
        title: 'OpenAI Cookbook',
        url: 'https://cookbook.openai.com/',
        description: 'Runnable examples for LLM APIs, retrieval, evaluation, and multimodal tasks.'
      },
      {
        title: 'LangChain Blog',
        url: 'https://blog.langchain.com/',
        description: 'In-depth articles on retrieval, agents, evaluation, and building LLM apps.'
      }
    ]
  },
  advanced: {
    title: 'Production GenAI, agents, and fine-tuning',
    links: [
      {
        title: 'LangGraph Documentation',
        url: 'https://docs.langchain.com/oss/python/langgraph/overview',
        description: 'Learn stateful workflows, durable execution, and human-in-the-loop patterns.'
      },
      {
        title: 'Hugging Face PEFT Documentation',
        url: 'https://huggingface.co/docs/peft/index',
        description: 'Practical parameter-efficient fine-tuning methods, including LoRA.'
      },
      {
        title: 'Amazon Bedrock Documentation',
        url: 'https://docs.aws.amazon.com/bedrock/',
        description: 'Official reference for building applications with hosted foundation models.'
      }
    ]
  },
  warmup: {
    title: 'Visual machine-learning foundations',
    links: [
      {
        title: 'Google ML Crash Course',
        url: 'https://developers.google.com/machine-learning/crash-course',
        description: 'Interactive lessons on core ML ideas, model quality, and neural networks.'
      },
      {
        title: '3Blue1Brown: Neural Networks',
        url: 'https://www.3blue1brown.com/topics/neural-networks',
        description: 'Visual intuition for neural networks, gradients, and backpropagation.'
      },
      {
        title: 'PyTorch Tutorials',
        url: 'https://pytorch.org/tutorials/',
        description: 'Guided exercises for tensors, model training, and practical deep learning.'
      }
    ]
  }
});
