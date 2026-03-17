export function ok(res, data = null, message = 'OK', meta = undefined) {
  return res.status(200).json({ success: true, message, data, meta });
}

export function created(res, data = null, message = 'Created') {
  return res.status(201).json({ success: true, message, data });
}

export function fail(res, status, message, details = undefined) {
  return res.status(status).json({ success: false, message, details });
}

