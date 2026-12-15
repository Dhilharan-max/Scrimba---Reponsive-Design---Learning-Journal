import { blogPosts } from './data.js';

const homepagePostContainer = document.getElementById('homepage-posts-container');
const recentPostContainer = document.getElementById('recent-posts-container')
const viewMoreBtn = document.getElementById('view-more')

function createArticle(post){
    const postElement = document.createElement('article');
    postElement.classList.add('post');
    postElement.innerHTML = `
        <img src="../${post.image}" alt="${post.title}">
        <time datetime="${post.date}">${post.date}</time>
        <h2>${post.title}</h2>
        <p>${post.intro}</p>
        <a href="#" class="read-more">Read more...</a>
    `;
    postElement.querySelector('.read-more').addEventListener('click', event => {
        event.preventDefault();
    });
    
    return postElement
}

if (viewMoreBtn){
    viewMoreBtn.addEventListener('click', function () {
        blogPosts.slice(6).forEach(post => homepagePostContainer.append(createArticle(post)))
        viewMoreBtn.style.display = "none"
    })
}

if (homepagePostContainer) {
    blogPosts.slice(0, 6).forEach(post => homepagePostContainer.append(createArticle(post)));
}

if (recentPostContainer) {
    blogPosts.slice(0, 3).forEach(post => recentPostContainer.append(createArticle(post)));
}

