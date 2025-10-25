import { useEffect, useRef, useState } from 'react';
import Cropper from 'cropperjs';
import Load from '../components/load.jsx';
import '../css/register.css'

function Create({ onClose }) {
  const [modalVisible, setModalVisible] = useState(false);
  const [cropperVisible, setCropperVisible] = useState(false);
  const [cropper, setCropper] = useState(null);
  const [croppedBlob, setCroppedBlob] = useState(null);
  const [formMethod, setFormMethod] = useState('POST');
  const [editingProduct, setEditingProduct] = useState(null);
  const [loader, setLoader] = useState(false);

  const cropperImageRef = useRef(null);
  const previewRef = useRef(null);
  const fileInputRef = useRef(null);
  const formRef = useRef(null);

  // Abrir modal
  const openModal = () => {
    setEditingProduct(null);
    setFormMethod('POST');
    setModalVisible(true);
    setCroppedBlob(null);
    if (formRef.current) formRef.current.reset();
    if (previewRef.current) previewRef.current.style.display = 'none';
  };

  // Cerrar modal
  const closeModal = () => {
    setModalVisible(false);
    if (onClose) onClose();
  };

  // Cambiar imagen
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      cropperImageRef.current.src = ev.target.result;
      setCropperVisible(true);

      if (cropper) cropper.destroy();

      const newCropper = new Cropper(cropperImageRef.current, {
        viewMode: 1,
        movable: false,
        zoomable: false,
        scalable: false,
        cropBoxMovable: true,
        cropBoxResizable: false,
        aspectRatio: 4 / 3,
        ready() {
          this.setCropBoxData({ width: 400, height: 300 });
        },
      });

      setCropper(newCropper);
    };
    reader.readAsDataURL(file);
  };

  const handleCancelCrop = () => {
    setCropperVisible(false);
    if (cropper) cropper.destroy();
  };

  const handleConfirmCrop = async () => {
    if (!cropper) return;
    const canvas = cropper.getCroppedCanvas({ imageSmoothingQuality: 'high' });
    const blob = await new Promise((res) =>
      canvas.toBlob(res, 'image/jpeg', 0.95)
    );
    setCroppedBlob(blob);

    previewRef.current.src = canvas.toDataURL('image/jpeg', 0.95);
    previewRef.current.style.display = 'block';
    setCropperVisible(false);
    cropper.destroy();
  };

  // Editar producto
  const openEditModal = (product) => {
    setEditingProduct(product);
    setFormMethod('editar');
    setModalVisible(true);

    setTimeout(() => {
      if (formRef.current) {
        formRef.current.name.value = product.name;
        formRef.current.description.value = product.description;
        formRef.current.price.value = product.price;
        formRef.current.category_id.value = product.category_id;
        formRef.current.branch_id.value = product.branch_id;
      }

      if (previewRef.current) {
        previewRef.current.src = product.image_url || '';
        previewRef.current.style.display = product.image_url ? 'block' : 'none';
      }
    }, 100);
  };

  // Submit del formulario
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoader(true);

    const formData = new FormData(formRef.current);
    const tipo = formMethod;
    const productId = editingProduct?.product_id;

    if (croppedBlob) {
      const productName = formData.get('name').trim().replace(/\s+/g, '_');
      formData.set('image_url', croppedBlob, `${productName}.jpg`);
    }

    const url =
      tipo === 'editar'
        ? `/admin/product/edit/${productId}`
        : `/admin/product/create`;

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'X-CSRF-TOKEN': document
            .querySelector('meta[name="csrf-token"]')
            .getAttribute('content'),
        },
        body: formData,
      });

      const result = await response.json();
      setLoader(false);

      if (response.ok) {
        alert(result.message);
        location.reload();
      } else if (response.status === 422) {
        alert('Errores:\n' + Object.values(result.errors).flat().join('\n'));
      } else {
        alert('Error: ' + (result.message || 'Ocurrió un problema'));
      }
    } catch (err) {
      setLoader(false);
      alert('Error de red: ' + err.message);
    }
  };

  return (
    <>
      {/* Loader */}
      {loader && <Load />}

      {/* Botón para abrir modal */}
¿

        <div className="modal-overlay active">
          <div className="register-user">
            <div>
              <h1>{formMethod === 'editar' ? 'Editar Producto' : 'Registrar Producto'}</h1>
              <button type="button" className="btn-close" onClick={closeModal}>
                ✕
              </button>
            </div>

            <form ref={formRef} onSubmit={handleSubmit}>
              <input type="hidden" name="_token" />
              <div className="mb-3">
                <label>Nombre</label>
                <input type="text" name="name" required />
              </div>
              <div className="mb-3">
                <label>Descripción</label>
                <input type="text" name="description" required />
              </div>
              <div className="mb-3">
                <label>Precio</label>
                <input type="text" name="price" required />
              </div>

              <div className="mb-3">
                <label>Imagen del producto</label>
                <div className="image-box">
                  <img ref={previewRef} alt="preview" style={{ display: 'none' }} />
                  <input
                    ref={fileInputRef}
                    type="file"
                    name="image_url"
                    accept="image/*,image/webp"
                    onChange={handleImageChange}
                  />
                </div>
              </div>

              <div className="card-footer">
                <button type="submit" className="btn update">
                  {formMethod === 'editar' ? 'Actualizar' : 'Registrar'}
                </button>
              </div>
            </form>
          </div>
        </div>
     

      {/* Modal de recorte */}
      {cropperVisible && (
        <div className="modal-overlay" style={{ display: 'flex', zIndex: 9999 }}>
          <div className="register-user">
            <h2>Recortar imagen</h2>
            <div style={{ maxHeight: '500px' }}>
              <img ref={cropperImageRef} style={{ maxWidth: '100%' }} />
            </div>
            <div style={{ marginTop: '10px', textAlign: 'right' }}>
              <button className="btn" onClick={handleCancelCrop}>
                Cancelar
              </button>
              <button className="btn update" onClick={handleConfirmCrop}>
                Recortar y guardar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Create;
