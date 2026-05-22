from flask import Flask, render_template, request
from flight_agent import get_flight_preferences, check_flights

app = Flask(__name__)

@app.route('/', methods=['GET', 'POST'])
def index():
    results = []
    search_prompt = ""
    error_message = None
    preferences = None

    if request.method == 'POST':
        search_prompt = request.form.get('prompt')
        if search_prompt:
            # 1. Use your existing AI function to parse the prompt
            preferences, error_details = get_flight_preferences(search_prompt)
            
            if preferences:
                # 2. Check flights (send_alert=False prevents emailing on every web search)
                # We get the list of flights back to display on the web page
                results = check_flights(preferences, send_alert=False)
                
                if not results:
                    error_message = "No flights found matching your criteria."
            else:
                error_message = f"AI Error: {error_details}"

    return render_template(
        'index.html', 
        results=results, 
        prompt=search_prompt, 
        error=error_message
    )

if __name__ == '__main__':
    app.run(debug=True)
