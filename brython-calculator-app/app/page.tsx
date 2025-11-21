"use client"

import { useEffect } from "react"

export default function CalculatorPage() {
  useEffect(() => {
    const loadBrython = async () => {
      const script = document.createElement("script")
      script.src = "https://cdn.jsdelivr.net/npm/brython@3/brython.min.js"

      script.onload = () => {
        // Add Python script with Brython type
        const pythonCode = document.createElement("script")
        pythonCode.type = "text/python"
        pythonCode.textContent = `
from browser import document

display = document['display']
operation = None
previous_value = None
should_reset = False

def set_display(value):
    display.text = str(value)

def input_number(num):
    global should_reset
    current = display.text
    if should_reset:
        display.text = str(num)
        should_reset = False
    else:
        if current == '0':
            display.text = str(num)
        else:
            display.text = current + str(num)

def input_decimal():
    global should_reset
    current = display.text
    if should_reset:
        display.text = '0.'
        should_reset = False
    elif '.' not in current:
        display.text = current + '.'

def set_operation(op):
    global operation, previous_value, should_reset
    if operation is not None and not should_reset:
        calculate()
    operation = op
    previous_value = float(display.text)
    should_reset = True

def calculate():
    global operation, previous_value, should_reset
    try:
        current = float(display.text)
        result = None
        
        if operation == '+':
            result = previous_value + current
        elif operation == '-':
            result = previous_value - current
        elif operation == '*':
            result = previous_value * current
        elif operation == '/':
            if current == 0:
                display.text = 'Error'
                return
            result = previous_value / current
        
        if result is not None:
            if result == int(result):
                display.text = str(int(result))
            else:
                display.text = str(round(result, 10))
        
        operation = None
        previous_value = None
        should_reset = True
    except:
        display.text = 'Error'

def clear():
    global operation, previous_value, should_reset
    display.text = '0'
    operation = None
    previous_value = None
    should_reset = False

# Create buttons
buttons_container = document['buttons']
button_layout = [
    [('7', lambda: input_number(7), 'number'),
     ('8', lambda: input_number(8), 'number'),
     ('9', lambda: input_number(9), 'number'),
     ('÷', lambda: set_operation('/'), 'operator')],
    [('4', lambda: input_number(4), 'number'),
     ('5', lambda: input_number(5), 'number'),
     ('6', lambda: input_number(6), 'number'),
     ('×', lambda: set_operation('*'), 'operator')],
    [('1', lambda: input_number(1), 'number'),
     ('2', lambda: input_number(2), 'number'),
     ('3', lambda: input_number(3), 'number'),
     ('−', lambda: set_operation('-'), 'operator')],
    [('0', lambda: input_number(0), 'number'),
     ('.', lambda: input_decimal(), 'number'),
     ('C', lambda: clear(), 'clear'),
     ('=', lambda: calculate(), 'equals')],
]

for row in button_layout:
    for btn_text, btn_action, btn_type in row:
        btn = document.createElement('button')
        btn.textContent = btn_text
        btn.className = btn_type
        btn.onclick = btn_action
        buttons_container.appendChild(btn)
`
        document.body.appendChild(pythonCode)

        // Initialize Brython after Python code is in DOM
        if (typeof (window as any).brython === "function") {
          ;(window as any).brython()
        }
      }

      document.head.appendChild(script)
    }

    loadBrython()
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-purple-500 to-purple-700 flex items-center justify-center p-5">
      <style>{`
        .calculator-container {
          background: white;
          border-radius: 20px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          padding: 30px;
          max-width: 400px;
          width: 100%;
        }

        h1 {
          text-align: center;
          color: #333;
          margin-bottom: 30px;
          font-size: 24px;
        }

        #display {
          width: 100%;
          padding: 20px;
          font-size: 32px;
          font-weight: bold;
          text-align: right;
          background: #f0f0f0;
          border: 2px solid #667eea;
          border-radius: 10px;
          margin-bottom: 20px;
          min-height: 60px;
          word-wrap: break-word;
          word-break: break-all;
          color: #333;
          font-family: monospace;
        }

        #buttons {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 10px;
          margin-bottom: 20px;
        }

        button {
          padding: 20px;
          font-size: 18px;
          font-weight: bold;
          border: none;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.2s ease;
          background: #f0f0f0;
          color: #333;
        }

        button:hover {
          background: #e0e0e0;
          transform: translateY(-2px);
        }

        button:active {
          transform: translateY(0);
        }

        .operator {
          background: #667eea;
          color: white;
        }

        .operator:hover {
          background: #5568d3;
        }

        .equals {
          background: #48bb78;
          color: white;
          grid-column: span 2;
        }

        .equals:hover {
          background: #38a169;
        }

        .clear {
          background: #f56565;
          color: white;
          grid-column: span 2;
        }

        .clear:hover {
          background: #e53e3e;
        }

        .number {
          background: #f0f0f0;
          color: #333;
        }

        .info {
          text-align: center;
          color: #999;
          font-size: 12px;
          margin-top: 20px;
        }
      `}</style>
      <div className="calculator-container">
        <h1>Calculator</h1>
        <div id="display">0</div>
        <div id="buttons"></div>
        <div className="info">Powered by Brython & Python</div>
      </div>
    </div>
  )
}
