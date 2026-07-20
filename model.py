from ollama import generate


def generate_text(text = "Hello there"):
    output = generate(model = 'qwen3:4b', prompt = text)['response'] 
    return output

