#!/usr/bin/env python3
"""
Prompt Helper & Optimization CLI Tool
Developed by: Alex Rivera (Prompt Engineer & Data Automation Specialist)

This utility automates prompt formatting, evaluates meta-variables injection,
and validates structured JSON configurations before running LLM API requests.
"""

import os
import json
import re
from typing import Dict, Any, List

class PromptOptimizer:
    def __init__(self, template: str):
        """
        Initialize with a base prompt template containing dynamic placeholders.
        e.g., "Summarize the customer transcript: {transcript} under {word_limit} words."
        """
        self.template = template
        self.placeholders = self._find_placeholders()

    def _find_placeholders(self) -> List[str]:
        """Extract all text items enclosed in curly braces {like_this}."""
        return re.findall(r'\{([^}]+)\}', self.template)

    def generate_prompt(self, variables: Dict[str, Any]) -> str:
        """Inject user variables into template placeholders."""
        missing = [p for p in self.placeholders if p not in variables]
        if missing:
            raise ValueError(f"Missing required parameters for formatting: {missing}")
        
        # Inject values
        formatted = self.template.format(**variables)
        return formatted

    def apply_structured_schema(self, prompt: str, schema: Dict[str, Any]) -> str:
        """
        Append instructions to force the LLM to output valid JSON matching a target schema.
        Adheres to robust prompt engineering guidelines.
        """
        schema_str = json.dumps(schema, indent=2)
        guardrails = (
            "\n\n"
            "=================== SYSTEM INSTRUCTIONS ===================\n"
            "You MUST format your final response strictly as a JSON object.\n"
            "Do not wrap the JSON output in markdown formatting blocks (e.g. ```json).\n"
            "Ensure the output conforms exactly to this target JSON schema:\n"
            f"{schema_str}\n"
            "==========================================================="
        )
        return prompt + guardrails

def run_sample_pipeline():
    print("--------------------------------------------------")
    print("  Prompt Optimizer & Data Ingestion Pipeline CLI  ")
    print("--------------------------------------------------")
    
    # Define a base prompt template for a Customer Support Summary
    base_template = (
        "You are a Senior support analyst. Analyze the transcript below:\n"
        "Customer transcript: \"{transcript}\"\n"
        "Department routing flag: {department}"
    )
    
    optimizer = PromptOptimizer(base_template)
    print(f"[1/3] Loaded prompt template. Found variables: {optimizer.placeholders}")
    
    # Sample variables (e.g. scraped lead/support details)
    variables = {
        "transcript": "Hello, I ordered a new mechanical keyboard 3 days ago. The tracking link you sent gives a 404. I need my tracking ID.",
        "department": "Logistics & Shipments"
    }
    
    # Generate filled prompt
    prompt = optimizer.generate_prompt(variables)
    print("\n[2/3] Injected data parameters:")
    print("--- Formatted Prompt ---")
    print(prompt)
    print("------------------------")
    
    # Target output schema for data entry system
    target_schema = {
        "type": "object",
        "properties": {
            "urgency": {"type": "string", "enum": ["LOW", "MEDIUM", "HIGH"]},
            "customer_issue": {"type": "string"},
            "tracking_issue": {"type": "boolean"},
            "suggested_reply": {"type": "string"}
        },
        "required": ["urgency", "customer_issue", "tracking_issue", "suggested_reply"]
    }
    
    # Construct final production prompt
    final_prompt = optimizer.apply_structured_schema(prompt, target_schema)
    print("\n[3/3] Applied structured schema guardrails:")
    print("--- Final Prompts For LLM ---")
    print(final_prompt)
    print("-----------------------------")
    print("\n✓ Pipeline simulation completed successfully!")

if __name__ == "__main__":
    run_sample_pipeline()
