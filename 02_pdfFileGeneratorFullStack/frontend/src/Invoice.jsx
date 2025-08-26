import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Invoice() {
  const [isLoading, setIsLoading] = useState(false);
	const navigate = useNavigate();

  const handleClick = async () => {
    setIsLoading(true);
    
    try {
      const response = await fetch('http://localhost:3000/invoice', {
        method: 'GET',
      });

      if (!response.ok) {
        throw new Error('Failed to generate PDF');
      }

      // Get the PDF blob
      const blob = await response.blob();
      
      // Create blob URL and open in new tab
      const url = window.URL.createObjectURL(blob);
      window.open(url, '_blank');
      
      // Cleanup after a short delay to ensure the tab opens
      setTimeout(() => {
        window.URL.revokeObjectURL(url);
      }, 1000);
      
      alert('PDF opened in new tab!');
      
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

	const handleGoHome = ()=>{
		navigate('/');
	}
  return (
    <>
		  <button onClick={handleGoHome} style={{ marginBottom: '10px' }}>
        ← Back to Home
      </button>
      <div>PDF Generator</div>
      <button onClick={handleClick} disabled={isLoading}>
        {isLoading ? 'Generating...' : 'click me'}
      </button>
    </>
  );
}

export default Invoice