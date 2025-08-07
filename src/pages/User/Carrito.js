import React from 'react';
import { 
  FaTrash, 
  FaPlus, 
  FaMinus, 
  FaArrowLeft, 
  FaShoppingCart,
  FaTruck
} from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import axios from 'axios';
import Swal from 'sweetalert2';

const Carrito = () => {
  const navigate = useNavigate();
  const { 
    cartItems, 
    updateQuantity, 
    removeFromCart, 
    cartTotal,
    cartCount,
    clearCart
  } = useCart();

  const handleCheckout = async () => {
    try {
      // Simula ID de usuario si no tienes login aún
      const id_usuario = 1;

      // Prepara productos para enviar - CORREGIDO PARA COINCIDIR CON BACKEND
      const productos = cartItems.map(item => ({
        id_producto: item.id, // Cambiado de 'id' a 'id_producto'
        cantidad: item.cantidad,
        precio_unitario: item.precio, // Cambiado de 'precio' a 'precio_unitario'
      }));

      const response = await axios.post('http://localhost:8000/api/compras', {
        id_usuario,
        productos
      });

      // Si todo sale bien
      Swal.fire({
        icon: 'success',
        title: 'Pedido realizado',
        text: 'Tu pedido ha sido procesado correctamente.'
      });

      clearCart(); // Limpia el carrito
      navigate('/'); // Redirige a inicio o puedes poner una ruta de confirmación

    } catch (error) {
      console.error('Error al realizar pedido:', error);
      
      // Mensaje de error más detallado
      let errorMessage = 'Ocurrió un error al procesar el pedido. Intenta nuevamente.';
      
      if (error.response) {
        // Si el backend devuelve un mensaje de error específico
        if (error.response.data && error.response.data.message) {
          errorMessage = error.response.data.message;
        }
        // Manejo específico para errores de stock
        else if (error.response.status === 400 && error.response.data.error) {
          errorMessage = error.response.data.error;
        }
      }

      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: errorMessage
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center mb-6">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center text-purple-600 hover:text-purple-800 transition-colors mr-4"
          >
            <FaArrowLeft className="mr-1" />
          </button>
          <h1 className="text-3xl font-bold text-purple-800">Tu Carrito de Compras</h1>
          {cartCount > 0 && (
            <span className="ml-2 bg-purple-600 text-white text-sm px-2 py-1 rounded-full">
              {cartCount} {cartCount === 1 ? 'artículo' : 'artículos'}
            </span>
          )}
        </div>

        {cartCount === 0 ? (
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <div className="w-24 h-24 mx-auto bg-purple-100 rounded-full flex items-center justify-center mb-4">
              <FaShoppingCart className="text-purple-600 text-3xl" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Tu carrito está vacío</h2>
            <p className="text-gray-600 mb-6">
              Parece que no has añadido ningún producto a tu carrito todavía
            </p>
            <button
              onClick={() => navigate('/')}
              className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              Explorar Productos
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Lista de productos */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="divide-y">
                  {cartItems.map(item => (
                    <div key={item.id} className="p-4 flex">
                      <div className="flex-shrink-0 w-24 h-24 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg overflow-hidden">
                        <img 
                          src={item.imagen} 
                          alt={item.nombre} 
                          className="w-full h-full object-contain"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = 'https://via.placeholder.com/100x100?text=Imagen+no+disponible';
                          }}
                        />
                      </div>
                      
                      <div className="ml-4 flex-grow">
                        <div className="flex justify-between">
                          <h3 className="font-semibold text-gray-800">{item.nombre}</h3>
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="text-gray-400 hover:text-red-500 transition-colors"
                          >
                            <FaTrash />
                          </button>
                        </div>
                        
                        <p className="text-purple-600 font-bold mt-1">
                          ${Number(item.precio).toFixed(2)}
                        </p>
                        
                        <div className="mt-3 flex items-center">
                          <button 
                            className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-md hover:bg-gray-100"
                            onClick={() => updateQuantity(item.id, item.cantidad - 1)}
                            disabled={item.cantidad <= 1}
                          >
                            <FaMinus className="text-xs" />
                          </button>
                          
                          <span className="mx-3 text-gray-800">{item.cantidad}</span>
                          
                          <button 
                            className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-md hover:bg-gray-100"
                            onClick={() => updateQuantity(item.id, item.cantidad + 1)}
                            disabled={item.cantidad >= item.stock}
                          >
                            <FaPlus className="text-xs" />
                          </button>
                          
                          <span className="ml-4 text-sm text-gray-600">
                            {item.stock > 0 ? `Stock: ${item.stock}` : 'Agotado'}
                          </span>
                        </div>
                        
                        <div className="mt-2 text-sm">
                          <span className="text-gray-600">Subtotal: </span>
                          <span className="font-semibold">
                            ${(Number(item.precio) * item.cantidad).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="p-4 flex justify-between border-t">
                  <button
                    onClick={clearCart}
                    className="px-4 py-2 text-red-600 hover:text-red-800 flex items-center"
                  >
                    <FaTrash className="mr-1" />
                    Vaciar carrito
                  </button>
                  
                  <button
                    onClick={() => navigate('/')}
                    className="px-4 py-2 text-purple-600 hover:text-purple-800 flex items-center"
                  >
                    <FaPlus className="mr-1" />
                    Seguir comprando
                  </button>
                </div>
              </div>
            </div>
            
            {/* Resumen de compra */}
            <div>
              <div className="bg-white rounded-xl shadow-lg p-6 sticky top-4">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Resumen de compra</h2>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-medium">${cartTotal.toFixed(2)}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-gray-600">Envío</span>
                    <span className="font-medium text-green-600">Gratis</span>
                  </div>
                  
                  <div className="flex justify-between pt-4 border-t">
                    <span className="text-lg font-bold">Total</span>
                    <span className="text-lg font-bold text-purple-700">${cartTotal.toFixed(2)}</span>
                  </div>
                </div>
                
                <button
                  onClick={handleCheckout}
                  className="w-full py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium"
                >
                  Proceder al pago
                </button>
                
                <div className="mt-6 p-4 bg-purple-50 rounded-lg">
                  <div className="flex items-start">
                    <FaTruck className="text-purple-600 mt-1 mr-2" />
                    <p className="text-sm text-purple-800">
                      Envío gratuito para artículos con un valor total de hasta $180
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Carrito;