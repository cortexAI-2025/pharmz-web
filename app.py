from flask import Flask, render_template, request, jsonify, send_from_directory
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import os

app = Flask(__name__, static_folder='src/assets', static_url_path='/assets')


@app.route('/')
def index():
    return render_template('index.html', active_page='accueil')


@app.route('/contact')
def contact():
    return render_template('contact.html', active_page='contact')


@app.route('/favicon.svg')
def favicon():
    return send_from_directory('public', 'favicon.svg', mimetype='image/svg+xml')


@app.route('/send-contact', methods=['POST'])
def send_contact():
    data = request.get_json()
    if not data:
        return jsonify({'success': False, 'error': 'Données invalides'}), 400

    company = data.get('company', '').strip()
    email = data.get('email', '').strip()
    message = data.get('message', '').strip()

    if not company or not email or not message:
        return jsonify({'success': False, 'error': 'Champs obligatoires manquants'}), 400

    smtp_host = os.environ.get('SMTP_HOST', 'smtp.gmail.com')
    smtp_port = int(os.environ.get('SMTP_PORT', 587))
    smtp_user = os.environ.get('SMTP_USER', '')
    smtp_pass = os.environ.get('SMTP_PASS', '')
    to_email = 'Pharmz.france@gmail.com'

    if not smtp_user or not smtp_pass:
        return jsonify({'success': False, 'error': 'SMTP non configuré — définissez SMTP_USER et SMTP_PASS.'}), 500

    try:
        msg = MIMEMultipart()
        msg['From'] = smtp_user
        msg['To'] = to_email
        msg['Reply-To'] = email
        msg['Subject'] = f'Demande de devis – {company}'
        body = f"Entreprise : {company}\nEmail : {email}\n\nMessage :\n{message}"
        msg.attach(MIMEText(body, 'plain', 'utf-8'))

        with smtplib.SMTP(smtp_host, smtp_port) as server:
            server.ehlo()
            server.starttls()
            server.login(smtp_user, smtp_pass)
            server.send_message(msg)

        return jsonify({'success': True})
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500


if __name__ == '__main__':
    app.run(debug=True, port=5000)
