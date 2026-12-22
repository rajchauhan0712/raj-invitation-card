const SPREADSHEET_ID = '1kyExYbTzPvaNB6x8BCNZ64g8TIKr00GmW8VXg-22ZX8'
const RSVP_SHEET_NAME = 'RSVPs'
const HEADERS = ['Submitted at', 'Guest name', 'Mobile number', 'Attending', 'Guest count', 'Message']

function doPost(e) {
  try {
    const fields = e && e.parameter ? e.parameter : {}
    if (fields.website) throw new Error('Spam check failed')

    const name = String(fields.guestName || '').trim()
    const mobile = String(fields.guestMobile || '').trim()
    const attendance = String(fields.attendance || '')
    const message = String(fields.message || '').trim()
    const guestCount = attendance === 'yes' ? Number(fields.guestCount) : 0

    if (name.length < 2 || name.length > 100) throw new Error('Invalid guest name')
    if (!/^[6-9]\d{9}$/.test(mobile)) throw new Error('Mobile number must be 10 digits')
    if (attendance !== 'yes' && attendance !== 'no') throw new Error('Invalid attendance selection')
    if (attendance === 'yes' && (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > 100)) {
      throw new Error('Invalid guest count')
    }
    if (message.length > 500) throw new Error('Message is too long')

    const lock = LockService.getScriptLock()
    lock.waitLock(10000)
    try {
      const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID)
      let sheet = spreadsheet.getSheetByName(RSVP_SHEET_NAME)
      if (!sheet) sheet = spreadsheet.insertSheet(RSVP_SHEET_NAME)

      if (sheet.getLastRow() === 0) {
        sheet.appendRow(HEADERS)
      } else {
        const existingHeaders = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0]
        if (HEADERS.some((header, index) => existingHeaders[index] !== header)) {
          throw new Error('RSVP sheet headers do not match')
        }
      }

      sheet.appendRow([
        new Date(),
        safeCellText_(name),
        safeCellText_('+91' + mobile),
        attendance === 'yes' ? 'Yes' : 'No',
        guestCount,
        safeCellText_(message),
      ])
    } finally {
      lock.releaseLock()
    }

    return resultPage_('RSVP submitted', 'Thank you. Your response has been added to the wedding guest list.', true)
  } catch (error) {
    console.error(error)
    return resultPage_('RSVP not submitted', 'Your response was not saved. Please return to the invitation and try again or contact the hosts.', false)
  }
}

function safeCellText_(value) {
  return /^[=+\-@]/.test(value) ? "'" + value : value
}

function resultPage_(heading, message, success) {
  const color = success ? '#14524a' : '#9b2c2c'
  return HtmlService.createHtmlOutput(
    '<!doctype html><html><head><meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<title>' + heading + '</title><style>' +
    'body{margin:0;padding:24px;background:#fff9ed;color:#243d37;font:16px system-ui,sans-serif}' +
    'main{max-width:480px;margin:12vh auto;padding:32px 24px;border:1px solid #b88a45;border-radius:20px;background:#fffdf6;text-align:center;box-shadow:0 12px 32px #243d3720}' +
    'h1{color:' + color + ';font-size:24px}p{line-height:1.6}' +
    '</style></head><body><main><h1>' + heading + '</h1><p>' + message + '</p></main></body></html>'
  ).setTitle(heading)
}
