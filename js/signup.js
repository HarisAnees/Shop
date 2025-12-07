 
        // DOM Elements
        const form = document.getElementById('signupForm');
        const steps = document.querySelectorAll('.form-step');
        const progressBar = document.querySelector('.progress-bar');
        const stepCircles = document.querySelectorAll('.step-circle');
        const stepLabels = document.querySelectorAll('.step-label');
        const passwordToggle = document.getElementById('togglePassword');
        const passwordInput = document.getElementById('password');
        const successMessage = document.getElementById('successMessage');

        
        // Current step
        let currentStep = 0;
        
        // Regex patterns for validation
        const patterns = {
            fullName: /^[a-zA-Z\s]{2,30}$/,
            email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            phone: /^[\+]?[1-9][\d]{0,15}$/,
            username: /^[a-zA-Z0-9_]{4,20}$/,
            password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
        };
        
        // Navigation functions
        function showStep(stepIndex) {
            // Hide all steps
            steps.forEach(step => step.classList.remove('active'));
            
            // Show current step
            steps[stepIndex].classList.add('active');
            
            // Update progress bar
            progressBar.style.width = `${(stepIndex + 1) * 33.33}%`;
            
            // Update step indicators
            stepCircles.forEach((circle, index) => {
                if (index <= stepIndex) {
                    circle.parentElement.classList.add('active');
                } else {
                    circle.parentElement.classList.remove('active');
                }
            });
            
            currentStep = stepIndex;
        }
        document.getElementById("submitForm").addEventListener("click", function(e){
    e.preventDefault(); // stop default submit if needed

    // your form validation code here...

    // if validation passes:
    window.location.href = "home.html";
});

        
        // Validation functions
        function validateField(fieldId, pattern) {
            const field = document.getElementById(fieldId);
            const error = document.getElementById(`${fieldId}Error`);
            
            if (!pattern.test(field.value.trim())) {
                field.classList.add('error');
                field.classList.remove('success');
                error.style.display = 'block';
                return false;
            } else {
                field.classList.remove('error');
                field.classList.add('success');
                error.style.display = 'none';
                return true;
            }
        }
        
        function validateStep1() {
            const isNameValid = validateField('fullName', patterns.fullName);
            const isEmailValid = validateField('email', patterns.email);
            const isPhoneValid = validateField('phone', patterns.phone);
            
            return isNameValid && isEmailValid && isPhoneValid;
        }
        
        function validateStep2() {
            const isUsernameValid = validateField('username', patterns.username);
            const isPasswordValid = validateField('password', patterns.password);
            
            // Confirm password validation
            const confirmPassword = document.getElementById('confirmPassword');
            const confirmPasswordError = document.getElementById('confirmPasswordError');
            const password = document.getElementById('password');
            
            if (confirmPassword.value !== password.value) {
                confirmPassword.classList.add('error');
                confirmPassword.classList.remove('success');
                confirmPasswordError.style.display = 'block';
                return false;
            } else {
                confirmPassword.classList.remove('error');
                confirmPassword.classList.add('success');
                confirmPasswordError.style.display = 'none';
            }
            
            return isUsernameValid && isPasswordValid;
        }
        
        function validateStep3() {
            const securityQuestion = document.getElementById('securityQuestion');
            const securityQuestionError = document.getElementById('securityQuestionError');
            const securityAnswer = document.getElementById('securityAnswer');
            const securityAnswerError = document.getElementById('securityAnswerError');
            const terms = document.getElementById('terms');
            const termsError = document.getElementById('termsError');
            
            let isValid = true;
            
            if (!securityQuestion.value) {
                securityQuestion.classList.add('error');
                securityQuestionError.style.display = 'block';
                isValid = false;
            } else {
                securityQuestion.classList.remove('error');
                securityQuestionError.style.display = 'none';
            }
            
            if (!securityAnswer.value.trim()) {
                securityAnswer.classList.add('error');
                securityAnswerError.style.display = 'block';
                isValid = false;
            } else {
                securityAnswer.classList.remove('error');
                securityAnswerError.style.display = 'none';
            }
            
            if (!terms.checked) {
                termsError.style.display = 'block';
                isValid = false;
            } else {
                termsError.style.display = 'none';
            }
            
            return isValid;
        }
        
        // Event Listeners
        document.getElementById('nextStep1').addEventListener('click', () => {
            if (validateStep1()) {
                showStep(1);
            }
        });
        
        document.getElementById('nextStep2').addEventListener('click', () => {
            if (validateStep2()) {
                showStep(2);
            }
        });
        
        document.getElementById('prevStep2').addEventListener('click', () => {
            showStep(0);
        });
        
        document.getElementById('prevStep3').addEventListener('click', () => {
            showStep(1);
        });
        
        // Password toggle
        passwordToggle.addEventListener('click', () => {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            passwordToggle.innerHTML = type === 'password' ? '<i class="far fa-eye"></i>' : '<i class="far fa-eye-slash"></i>';
        });
        
        // Form submission
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            if (validateStep3()) {
                // In a real application, you would send the data to a server here
                // For demonstration, we'll just show the success message
                form.style.display = 'none';
                successMessage.style.display = 'block';
            }
        });
        
        // Real-time validation
        document.getElementById('fullName').addEventListener('input', () => {
            validateField('fullName', patterns.fullName);
        });
        
        document.getElementById('email').addEventListener('input', () => {
            validateField('email', patterns.email);
        });
        
        document.getElementById('phone').addEventListener('input', () => {
            validateField('phone', patterns.phone);
        });
        
        document.getElementById('username').addEventListener('input', () => {
            validateField('username', patterns.username);
        });
        
        document.getElementById('password').addEventListener('input', () => {
            validateField('password', patterns.password);
            
            // Also validate confirm password if it has a value
            const confirmPassword = document.getElementById('confirmPassword');
            if (confirmPassword.value) {
                const confirmPasswordError = document.getElementById('confirmPasswordError');
                if (confirmPassword.value !== passwordInput.value) {
                    confirmPassword.classList.add('error');
                    confirmPasswordError.style.display = 'block';
                } else {
                    confirmPassword.classList.remove('error');
                    confirmPasswordError.style.display = 'none';
                }
            }
        });
        
        document.getElementById('confirmPassword').addEventListener('input', () => {
            const confirmPasswordError = document.getElementById('confirmPasswordError');
            if (document.getElementById('confirmPassword').value !== passwordInput.value) {
                document.getElementById('confirmPassword').classList.add('error');
                confirmPasswordError.style.display = 'block';
            } else {
                document.getElementById('confirmPassword').classList.remove('error');
                confirmPasswordError.style.display = 'none';
            }
        });
        
        // Reset form function
        function resetForm() {
            form.reset();
            form.style.display = 'block';
            successMessage.style.display = 'none';
            showStep(0);
            
            // Clear validation states
            document.querySelectorAll('.form-control').forEach(field => {
                field.classList.remove('error', 'success');
            });
            
            document.querySelectorAll('.error-message').forEach(error => {
                error.style.display = 'none';
            });
        }
    