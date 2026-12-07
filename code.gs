const API_FUNCS_ = {
  getInitialData, authenticateUser, registerGuruSelf, changeGuruPin, changeAdminPin,
  submitPresensi, submitIzin, updateStatusIzin, getMonthlyReport, saveGuru,
  deleteGuru, saveSettings, submitLKH, updateRekapOtomatis
};

function doPost(e) {
  try {
    const req = JSON.parse(e.postData.contents);
    const fn = API_FUNCS_[req.fn];
    if (!fn) return json_(fail_('Fungsi tidak diizinkan.'));
    return json_(fn.apply(null, req.args || []));
  } catch (err) {
    return json_(fail_('Error: ' + err));
  }
}
function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o))
    .setMimeType(ContentService.MimeType.JSON);
}