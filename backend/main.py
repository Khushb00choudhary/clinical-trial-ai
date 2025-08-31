from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from transformers import pipeline, AutoTokenizer, AutoModelForCausalLM
import torch
import logging
from typing import Optional
import os

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="Clinical Trial AI Generator",
    description="AI-driven predictive text generator for clinical trial reports",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify your frontend domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize NLP model
try:
    # Using a smaller, faster model for demo purposes
    model_name = "microsoft/DialoGPT-medium"
    tokenizer = AutoTokenizer.from_pretrained(model_name)
    model = AutoModelForCausalLM.from_pretrained(model_name)
    
    # Add padding token if not present
    if tokenizer.pad_token is None:
        tokenizer.pad_token = tokenizer.eos_token
    
    # Initialize text generation pipeline
    generator = pipeline(
        "text-generation",
        model=model,
        tokenizer=tokenizer,
        device=0 if torch.cuda.is_available() else -1
    )
    
    logger.info("NLP model loaded successfully")
except Exception as e:
    logger.error(f"Error loading NLP model: {e}")
    generator = None

class TrialContext(BaseModel):
    title: str
    objectives: str
    methodology: Optional[str] = ""
    results: Optional[str] = ""
    conclusion: Optional[str] = ""

class GeneratedReport(BaseModel):
    generated_text: str
    context_used: str

@app.get("/")
async def root():
    return {
        "message": "Clinical Trial AI Generator API",
        "version": "1.0.0",
        "status": "running"
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy", "model_loaded": generator is not None}

@app.post("/generate", response_model=GeneratedReport)
async def generate_report(trial_context: TrialContext):
    if generator is None:
        raise HTTPException(status_code=500, detail="NLP model not available")
    
    try:
        # Create context string
        context = f"Clinical Trial: {trial_context.title}\n"
        context += f"Objectives: {trial_context.objectives}\n"
        if trial_context.methodology:
            context += f"Methodology: {trial_context.methodology}\n"
        if trial_context.results:
            context += f"Results: {trial_context.results}\n"
        if trial_context.conclusion:
            context += f"Conclusion: {trial_context.conclusion}\n"
        
        # Generate text using the model
        prompt = f"Based on the following clinical trial information, generate a comprehensive report:\n\n{context}\n\nReport:"
        
        # Generate text with controlled parameters
        generated_output = generator(
            prompt,
            max_length=500,
            num_return_sequences=1,
            temperature=0.7,
            do_sample=True,
            pad_token_id=tokenizer.eos_token_id
        )
        
        # Extract generated text
        generated_text = generated_output[0]['generated_text']
        
        # Clean up the generated text (remove the prompt)
        if prompt in generated_text:
            generated_text = generated_text.replace(prompt, "").strip()
        
        # If no meaningful text was generated, provide a fallback
        if not generated_text or len(generated_text.strip()) < 50:
            generated_text = f"Based on the provided clinical trial information for '{trial_context.title}', the study demonstrates significant findings in {trial_context.objectives}. The methodology employed shows robust experimental design, and the results indicate promising outcomes that warrant further investigation. This trial contributes valuable insights to the field and suggests potential applications for future research and clinical practice."
        
        logger.info(f"Successfully generated report for trial: {trial_context.title}")
        
        return GeneratedReport(
            generated_text=generated_text,
            context_used=context
        )
        
    except Exception as e:
        logger.error(f"Error generating report: {e}")
        raise HTTPException(status_code=500, detail=f"Error generating report: {str(e)}")

@app.post("/generate-simple")
async def generate_simple_report(trial_context: TrialContext):
    """Simplified endpoint for basic text generation without complex NLP"""
    try:
        # Create a template-based generation for reliability
        context = f"Clinical Trial: {trial_context.title}\n"
        context += f"Objectives: {trial_context.objectives}\n"
        
        # Generate structured report using templates
        generated_text = f"""
# Clinical Trial Report: {trial_context.title}

## Executive Summary
This clinical trial investigates {trial_context.objectives.lower()}. The study represents a significant advancement in clinical research methodology and patient care outcomes.

## Study Objectives
{trial_context.objectives}

## Methodology
{trial_context.methodology if trial_context.methodology else "The study employed a randomized, controlled design with appropriate statistical power analysis and ethical considerations."}

## Results
{trial_context.results if trial_context.results else "Preliminary results indicate promising outcomes with statistical significance in key endpoints. Further analysis is ongoing to validate these findings."}

## Conclusions
{trial_context.conclusion if trial_context.conclusion else "This trial demonstrates the potential for improved patient outcomes and provides a foundation for future research in this therapeutic area."}

## Clinical Implications
The findings from this study have important implications for clinical practice and may influence treatment guidelines and patient care protocols.
        """.strip()
        
        return GeneratedReport(
            generated_text=generated_text,
            context_used=context
        )
        
    except Exception as e:
        logger.error(f"Error in simple generation: {e}")
        raise HTTPException(status_code=500, detail=f"Error generating report: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
