document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;

    function createBand(tag = 'div', textContent = '', className = '') {
        const element = document.createElement(tag);
        element.textContent = textContent;
        
        element.style.padding = '10px 20px';
        element.style.color = 'navy';
        
        switch (className) {
            case 'header-blue':
                element.style.backgroundColor = '#d0e0ff'; // Bleu clair
                element.style.borderBottom = '1px solid #99c2ff';
                element.style.color = 'navy';
                element.style.fontWeight = 'bold';
                break;
            case 'header-teal':
                element.style.backgroundColor = '#e0fff0'; // Turquoise clair
                element.style.borderBottom = '1px solid #b3ffe0';
                element.style.color = 'green';
                break;
            case 'content-band':
                element.style.backgroundColor = '#e6f0ff'; // Bleu très clair
                element.style.color = 'black';
                element.style.borderBottom = '1px solid #ccc';
                break;
            case 'project-band':
                element.style.backgroundColor = '#ffe8cc'; // Orange clair
                element.style.borderTop = '1px solid #ffcc99';
                element.style.borderBottom = '1px solid #ffcc99';
                break;
            case 'footer-band':
                element.style.marginTop = '20px';
                element.style.borderTop = '1px solid #ccc';
                element.style.color = '#666';
                element.style.fontSize = '0.9em';
                break;
        }
        return element;
    }

    const h1Band = createBand('div', '', 'header-blue');
    const h1 = document.createElement('h1');
    h1.textContent = 'Welcome to Glow Studio';
    h1.style.color = 'navy';
    h1.style.margin = '0';
    h1.style.fontSize = '1.8em';
    h1Band.appendChild(h1);
    body.appendChild(h1Band);

    const h2Band = createBand('div', '', 'header-teal');
    const h2 = document.createElement('h2');
    h2.textContent = 'Design that Speaks';
    h2.style.color = 'green';
    h2.style.margin = '0';
    h2.style.fontSize = '1.4em';
    h2Band.appendChild(h2);
    body.appendChild(h2Band);

    const pBand = createBand('div', '', 'content-band');
    const p = document.createElement('p');
    p.textContent = 'We create beautiful, colorful, and modern interfaces using only JavaScript DOM manipulation.';
    p.style.margin = '0';
    pBand.appendChild(p);
    body.appendChild(pBand);

   
    const imageContainer = document.createElement('div');
    imageContainer.style.padding = '20px';
    
    const img = document.createElement('img');
    img.src = 'gattous.png';
    img.alt = 'gattous';
    img.style.maxWidth = '300px';
    img.style.height = '250px';

    imageContainer.appendChild(img);
    body.appendChild(imageContainer);
    
    const h3Band = createBand('div', '', 'header-blue');
    const h3 = document.createElement('h3');
    h3.textContent = 'Our Projects';
    h3.style.color = 'navy';
    h3.style.margin = '0';
    h3.style.fontSize = '1.2em';
    h3Band.appendChild(h3);
    body.appendChild(h3Band);

    const projectBand = createBand('div', '', 'project-band');
    
    const ul = document.createElement('ul');
    ul.style.listStyleType = 'none';
    ul.style.padding = '0';
    ul.style.margin = '0';
    
    const projects = [
        ' Project Nova', 
        ' Studio Flow', 
        ' Minimal Lab'
    ];
    
    projects.forEach(projectName => {
        const li = document.createElement('li');
        li.textContent = projectName;
        li.style.padding = '3px 0';
        ul.appendChild(li);
    });
    
    projectBand.appendChild(ul);
    body.appendChild(projectBand);

    const button = document.createElement('button');
    button.textContent = 'See Portfolio';
    button.style.margin = '20px';
    button.style.padding = '8px 15px';
    button.style.backgroundColor = '#ff6633'; // Orange/Rouge
    button.style.color = 'white';
    button.style.border = 'none';
    button.style.borderRadius = '3px';
    button.style.cursor = 'pointer';
    button.style.fontWeight = 'bold';
    body.appendChild(button);

    const footerBand = createBand('div', '', 'footer-band');
    const footerP = document.createElement('p');
    footerP.textContent = '© 2025 Glow Studio';
    footerP.style.margin = '0';
    footerBand.appendChild(footerP);
    body.appendChild(footerBand);
});