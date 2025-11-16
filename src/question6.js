// tüm script içeriğini buraya yazdım
// soru 3
// (read-only) olan alanları hesaplayan fonksiyon
function getElementValue(id) {
  return parseFloat(document.getElementById(id).value) || 0;
}
function calculateTotals() {
  const price = getElementValue('price');
  const quantity = getElementValue('quantity');
  const discountPercent = getElementValue('discount');
  const vatPercent = getElementValue('vat');
  // Toplam Tutar
  const total = price * quantity;
  document.getElementById('total').value = total.toFixed(2);

  // İndirim Tutarı
  const discountAmount = (total * discountPercent) / 100;
  document.getElementById('discountAmount').value = discountAmount.toFixed(2);

  // İndirimli Toplam Tutar
  const discountedTotal = total - discountAmount;
  document.getElementById('discountedTotal').value = discountedTotal.toFixed(2);

  // KDV Tutarı
  const vatAmount = (discountedTotal * vatPercent) / 100;
  document.getElementById('vatAmount').value = vatAmount.toFixed(2);

  // KDV'li Toplam Tutar
  const totalWithVat = discountedTotal + vatAmount;
  document.getElementById('totalWithVat').value = totalWithVat.toFixed(2);
}

//************************************************************************************* */

// soru 6
// API'den veri çekip tabloya dolduran fonksiyon
function ScriptFunction() {
  const apiURL = 'https://dummy.restapiexample.com/api/v1/employees';
  let employees = null;
  const storedData = localStorage.getItem('employees');
  if (storedData) {
    employees = JSON.parse(storedData);

    const tbody = document.querySelector('#dataGrid tbody');
    employees.forEach((emp) => {
      const row = document.createElement('tr');
      row.innerHTML = `
            <td>${emp.id}</td>
            <td>${emp.employee_name}</td>
            <td>${emp.employee_salary}</td>
            <td>${emp.employee_age}</td>
          `;
      tbody.appendChild(row);
    });
  } else {
    fetch(apiURL)
      .then((response) => response.json())
      .then((data) => {
        // chack if data in localstorage4

        localStorage.setItem('employees', JSON.stringify(data.data));
        employees = data.data;

        // set data to localstorage

        const tbody = document.querySelector('#dataGrid tbody');
        employees.forEach((emp) => {
          const row = document.createElement('tr');
          row.innerHTML = `
            <td>${emp.id}</td>
            <td>${emp.employee_name}</td>
            <td>${emp.employee_salary}</td>
            <td>${emp.employee_age}</td>
          `;
          tbody.appendChild(row);
        });
      })
      .catch((error) => console.error('Hata:', error));
  }
}
//************************************************************************************* */
