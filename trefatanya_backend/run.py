from app import create_app

# The create_app function handles the setup and returns the configured Flask app
app = create_app()

if __name__ == '__main__':
    # Flask will automatically use the PORT environment variable if set
    app.run(debug=True)