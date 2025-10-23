:root {
    --color-primary: #007bff;
    --color-secondary: #00bcd4;
    --color-text: #343a40; 
    --color-background: #f8f9fa;
    --color-error: #dc3545; 
    --color-success: #28a745;
    --color-border: #ced4da;
    --font-sans: 'Arial', 'Helvetica', sans-serif;
}

* {
    box-sizing: border-box;
}

body {
    font-family: var(--font-sans);
    background-color: var(--color-background);
    color: var(--color-text);
    margin: 0;
    padding: 30px 10px;
    display: flex;
    justify-content: center;
    align-items: flex-start;
    min-height: 100vh;
}

.container {
    background-color: #fff;
    padding: 35px;
    border-radius: 10px;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    max-width: 700px;
    width: 100%;
}

.header-branding {
    display: flex;
    align-items: center;
    justify-content: center; 
    margin-bottom: 10px;
}

.logo {
    height: 40px; 
    width: auto;
    margin-right: 15px;
    border-radius: 5px; 
}

.main-title {
    color: var(--color-primary);
    text-align: center;
    font-size: 2.5em;
    margin: 0;
}

header h2 {
    color: var(--color-secondary);
    text-align: center;
    margin-top: 5px;
    font-size: 1.5em;
    border-bottom: 2px solid var(--color-border);
    padding-bottom: 10px;
}

.section-group {
    border: 1px solid #e9ecef;
    border-radius: 8px;
    padding: 15px 20px 5px;
    margin-bottom: 25px;
}

.section-group legend {
    font-size: 1.2em;
    font-weight: bold;
    color: var(--color-primary);
    padding: 0 10px;
}

.date-group {
    display: flex;
    gap: 10px;
}

.date-group select {
    flex: 1; 
    min-width: 0; 
}

.form-group {
    margin-bottom: 15px;
}

.form-group label {
    display: block;
    margin-bottom: 5px;
    font-weight: 600;
    color: var(--color-text);
}

input[type="text"],
select,
textarea {
    width: 100%;
    padding: 10px;
    border: 1px solid var(--color-border);
    border-radius: 5px;
    box-sizing: border-box;
    transition: border-color 0.3s, box-shadow 0.3s;
}

.rating-item {
    padding: 8px 0;
    border-bottom: 1px dashed #eee;
}

.radio-options-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 5px 0;
}

.radio-options-row label {
    background-color: #f0f8ff; 
    padding: 5px 10px;
    border-radius: 5px;
    font-weight: normal;
}

.submit-btn {
    background-color: var(--color-primary);
    color: white;
    padding: 12px 20px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-size: 1.1em;
    width: 100%;
    margin-top: 20px;
    transition: background-color 0.3s, transform 0.2s;
    font-weight: bold;
}

.error-message {
    color: var(--color-error);
    font-size: 0.85em;
    margin-top: 5px;
    display: block;
    font-weight: 500;
}

.hidden {
    display: none !important;
}

.confirmation-message {
    text-align: center;
    padding: 40px 20px;
    border: 3px solid var(--color-success);
    border-radius: 10px;
    margin-top: 20px;
    background-color: #d4edda;
    color: var(--color-success);
}

@media (max-width: 576px) {
    .container {
        padding: 20px 15px;
    }
    .date-group {
        flex-direction: column; 
        gap: 5px;
    }
}
