import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, LogIn } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import { useTranslation } from 'react-i18next'; // <-- Add this

const Login = () => {
  const { t } = useTranslation(); // <-- Add this
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const loadingToast = toast.loading(t('login.signingIn'), { duration: 3000 }); // <-- Use t

    try {
      const response = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const data = await response.json();
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));

        toast.dismiss(loadingToast);
        toast.success(t('login.success'), {
          duration: 2000,
          position: 'top-center',
          icon: '🎉',
        });
        setTimeout(() => {
          navigate('/dashboard');
        }, 2000);
      } else {
        const data = await response.json();
        setError(data.message);

        toast.dismiss(loadingToast);
        toast.error(data.message || t('login.failed'), {
          duration: 4000,
          position: 'top-right',
        });
      }
    } catch (err) {
      setError(t('login.error'));
      toast.dismiss(loadingToast);
      toast.error(t('login.connectionError'), {
        duration: 4000,
        position: 'top-right',
      });
    }
  };

  const validateForm = () => {
    if (!formData.email || !formData.password) {
      toast.error(t('login.fillAllFields'), {
        duration: 3000,
        position: 'top-right',
      });
      return false;
    }
    if (!formData.email.includes('@')) {
      toast.error(t('login.validEmail'), {
        duration: 3000,
        position: 'top-right',
      });
      return false;
    }
    return true;
  };

  const handleSubmitWithValidation = (e) => {
    e.preventDefault();
    if (validateForm()) {
      handleSubmit(e);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-blue-50 to-white">
      <Toaster 
        toastOptions={{
          style: {
            background: '#333',
            color: '#fff',
          },
          success: {
            style: {
              background: '#22c55e',
            },
          },
          error: {
            style: {
              background: '#ef4444',
            },
          },
        }}
      />
      <div className="max-w-md w-full mx-4">
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800">{t('login.welcome')}</h2>
            <p className="text-gray-600 mt-2">{t('login.signInToAccount')}</p>
          </div>

          {error && (
            <div className="mb-4 p-4 bg-red-50 border-l-4 border-red-500 text-red-700">
              <p>{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmitWithValidation} className="space-y-6">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="email"
                name="email"
                placeholder={t('login.emailPlaceholder')}
                value={formData.email}
                onChange={handleChange}
                onBlur={() => {
                  if (!formData.email && document.activeElement !== document.querySelector('input[name="email"]')) {
                    toast.error(t('login.emailRequired'), {
                      duration: 2000,
                      position: 'top-right',
                    });
                  }
                }}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>

            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="password"
                name="password"
                placeholder={t('login.passwordPlaceholder')}
                value={formData.password}
                onChange={handleChange}
                onBlur={() => {
                  if (!formData.password && document.activeElement !== document.querySelector('input[name="password"]')) {
                    toast.error(t('login.passwordRequired'), {
                      duration: 2000,
                      position: 'top-right',
                    });
                  }
                }}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>

            <div>
              <button
                type="submit"
                className="w-full flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
              >
                <LogIn className="w-5 h-5 mr-2" />
                {t('login.signIn')}
              </button>
            </div>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              {t('login.noAccount')}{' '}
              <Link
                to="/signup"
                className="font-medium text-blue-600 hover:text-blue-500"
                onClick={() => {
                  toast.dismiss();
                }}
              >
                {t('login.signUpHere')}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
