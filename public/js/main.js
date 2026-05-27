function toggleMenu() {
  document.querySelector('.nav')?.classList.toggle('open');
}

function openOrderModal(id, name, price) {
  document.getElementById('modalServiceId').value = id;
  document.getElementById('modalServiceName').textContent = name;
  document.getElementById('modalPrice').textContent = '$' + parseFloat(price).toLocaleString();
  document.getElementById('orderModal').style.display = 'flex';
}
function closeOrderModal() {
  document.getElementById('orderModal').style.display = 'none';
}

function openStatusModal(orderId, currentStatus, currentComment) {
  var form = document.getElementById('statusForm');
  form.action = '/admin/orders/' + orderId + '/status';
  document.getElementById('statusSelect').value = currentStatus;
  document.getElementById('adminCommentField').value = currentComment;
  document.getElementById('statusModal').style.display = 'flex';
}
function closeStatusModal() {
  document.getElementById('statusModal').style.display = 'none';
}

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal').forEach(function(m) { m.style.display = 'none'; });
  }
});

document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('.alert').forEach(function(el) {
    setTimeout(function() {
      el.style.transition = 'opacity .5s';
      el.style.opacity = '0';
      setTimeout(function() { el.remove(); }, 500);
    }, 5000);
  });
});
