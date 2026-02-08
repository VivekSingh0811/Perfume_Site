import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// ===== 3D MODEL SETUP (CLEAN - NO UI CONTROLS) =====
class PerfumeScene {
    constructor() {
        this.canvas = document.getElementById('canvas-3d');
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.controls = null;
        this.model = null;
        this.init();
    }

    init() {
        // Scene setup
        this.scene = new THREE.Scene();
        this.scene.background = null; // Transparent background

        // Camera setup
        this.camera = new THREE.PerspectiveCamera(
            45,
            this.canvas.clientWidth / this.canvas.clientHeight,
            0.1,
            1000
        );
        this.camera.position.set(0, 0, 5);

        // Renderer setup
        this.renderer = new THREE.WebGLRenderer({
            canvas: this.canvas,
            alpha: true,
            antialias: true
        });
        this.renderer.setSize(this.canvas.clientWidth, this.canvas.clientHeight);
        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.renderer.outputEncoding = THREE.sRGBEncoding;
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.2;

        // Controls setup - HIDDEN, NO UI ELEMENTS
        this.controls = new OrbitControls(this.camera, this.renderer.domElement);
        this.controls.enableDamping = true;
        this.controls.dampingFactor = 0.05;
        this.controls.enableZoom = true;
        this.controls.enablePan = false;
        this.controls.autoRotate = true;
        this.controls.autoRotateSpeed = 2;
        this.controls.minDistance = 2;
        this.controls.maxDistance = 10;

        // Make controls silent - no visual feedback
        this.controls.enableKeys = false;

        // Lighting setup
        this.setupLights();

        // Load model
        this.loadModel();

        // Handle window resize
        window.addEventListener('resize', () => this.onWindowResize());

        // Start animation loop
        this.animate();
    }

    setupLights() {
        // Ambient light for overall illumination
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        this.scene.add(ambientLight);

        // Main directional light (golden tone from top-right)
        const mainLight = new THREE.DirectionalLight(0xd4af37, 1.8);
        mainLight.position.set(5, 5, 5);
        this.scene.add(mainLight);

        // Fill light (cool blue tone from left)
        const fillLight = new THREE.DirectionalLight(0x6b8cff, 0.6);
        fillLight.position.set(-5, 0, -5);
        this.scene.add(fillLight);

        // Rim light (white for highlights from behind)
        const rimLight = new THREE.DirectionalLight(0xffffff, 1.0);
        rimLight.position.set(0, -3, -5);
        this.scene.add(rimLight);

        // Point light for sparkle effect
        const pointLight = new THREE.PointLight(0xd4af37, 1.2, 10);
        pointLight.position.set(2, 3, 2);
        this.scene.add(pointLight);

        // Hemisphere light for natural ambient
        const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444, 0.5);
        this.scene.add(hemiLight);
    }

    loadModel() {
        const loader = new GLTFLoader();

        loader.load(
            'perfume3.glb',
            (gltf) => {
                this.model = gltf.scene;

                // Center and scale the model
                const box = new THREE.Box3().setFromObject(this.model);
                const center = box.getCenter(new THREE.Vector3());
                const size = box.getSize(new THREE.Vector3());

                const maxDim = Math.max(size.x, size.y, size.z);
                const scale = 3.0 / maxDim; // Slightly larger scale

                this.model.scale.multiplyScalar(scale);
                this.model.position.sub(center.multiplyScalar(scale));

                // Enhance materials for premium look
                this.model.traverse((child) => {
                    if (child.isMesh) {
                        child.castShadow = true;
                        child.receiveShadow = true;

                        if (child.material) {
                            // Make materials more reflective and premium
                            child.material.metalness = 0.4;
                            child.material.roughness = 0.3;
                            child.material.envMapIntensity = 1.5;
                        }
                    }
                });

                this.scene.add(this.model);
                console.log('Perfume model loaded successfully');
            },
            (progress) => {
                const percent = (progress.loaded / progress.total) * 100;
                console.log(`Loading perfume model: ${percent.toFixed(2)}%`);
            },
            (error) => {
                console.error('Error loading perfume model:', error);
            }
        );
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        // Update controls
        this.controls.update();

        // Render scene
        this.renderer.render(this.scene, this.camera);
    }

    onWindowResize() {
        const width = this.canvas.clientWidth;
        const height = this.canvas.clientHeight;

        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();

        this.renderer.setSize(width, height);
    }
}

// ===== NAVIGATION SCROLL EFFECT =====
class Navigation {
    constructor() {
        this.navbar = document.querySelector('.navbar');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.init();
    }

    init() {
        // Scroll effect
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                this.navbar.style.padding = '1rem 0';
                this.navbar.style.background = 'rgba(18, 18, 26, 0.95)';
            } else {
                this.navbar.style.padding = '1.5rem 0';
                this.navbar.style.background = 'rgba(26, 26, 40, 0.7)';
            }
        });

        // Smooth scroll for nav links
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);

                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });

                    // Update active link
                    this.navLinks.forEach(l => l.classList.remove('active'));
                    link.classList.add('active');
                }
            });
        });
    }
}

// ===== PRODUCT INTERACTIONS =====
class ProductGallery {
    constructor() {
        this.products = document.querySelectorAll('.product-card');
        this.cartCount = 0;
        this.init();
    }

    init() {
        // Add to cart functionality
        const addToCartButtons = document.querySelectorAll('.btn-add-cart');
        addToCartButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.stopPropagation();
                this.addToCart();
                this.animateButton(button);
            });
        });

        // Quick view functionality
        const quickViewButtons = document.querySelectorAll('.btn-quick-view');
        quickViewButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.stopPropagation();
                this.showQuickView();
            });
        });
    }

    addToCart() {
        this.cartCount++;
        const cartCountElement = document.querySelector('.cart-count');
        cartCountElement.textContent = this.cartCount;

        // Animate cart icon
        const cartBtn = document.getElementById('cart-btn');
        cartBtn.style.transform = 'scale(1.2)';
        setTimeout(() => {
            cartBtn.style.transform = 'scale(1)';
        }, 200);
    }

    animateButton(button) {
        const originalText = button.textContent;
        button.textContent = '✓ Added';
        button.style.background = 'linear-gradient(135deg, #4ade80 0%, #22c55e 100%)';
        button.style.color = '#fff';
        button.style.borderColor = 'transparent';

        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = 'transparent';
            button.style.color = '';
            button.style.borderColor = '';
        }, 2000);
    }

    showQuickView() {
        // Placeholder for quick view modal
        console.log('Quick view clicked');
        alert('Quick view feature - This would open a modal with product details');
    }
}

// ===== NEWSLETTER FORM =====
class Newsletter {
    constructor() {
        this.form = document.querySelector('.newsletter-form');
        this.init();
    }

    init() {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = this.form.querySelector('.newsletter-input').value;
            this.subscribe(email);
        });
    }

    subscribe(email) {
        // Placeholder for newsletter subscription
        console.log('Subscribing:', email);
        alert(`Thank you for subscribing with ${email}!`);
        this.form.querySelector('.newsletter-input').value = '';
    }
}

// ===== SCROLL ANIMATIONS =====
class ScrollAnimations {
    constructor() {
        this.observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };
        this.init();
    }

    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, this.observerOptions);

        // Observe elements
        const animatedElements = document.querySelectorAll('.product-card, .feature, .about-image');
        animatedElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    }
}

// ===== INITIALIZE APP =====
document.addEventListener('DOMContentLoaded', () => {
    // Initialize 3D scene
    new PerfumeScene();

    // Initialize navigation
    new Navigation();

    // Initialize product gallery
    new ProductGallery();

    // Initialize newsletter
    new Newsletter();

    // Initialize scroll animations
    new ScrollAnimations();

    console.log('Luxe Parfum website initialized');
});
