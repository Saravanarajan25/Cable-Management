# End-to-End Testing Guide for Cable Bill Manager

## Prerequisites
- Backend server running on http://localhost:3001
- Frontend server running on http://localhost:8080
- Browser with developer tools (Chrome/Firefox/Edge)

---

## 🔐 Module 1: Authentication Testing

### Test 1.1: Invalid Credentials
1. Open http://localhost:8080
2. Enter:
   - Username: `wronguser`
   - Password: `wrongpass`
3. Click "Sign In"
4. **Expected:** Error toast appears saying "Invalid username or password"
5. **Expected:** User stays on login page

### Test 1.2: Valid Credentials
1. Clear the form
2. Enter:
   - Username: `admin`
   - Password: `admin123`
3. Click "Sign In"
4. **Expected:** Success toast appears
5. **Expected:** Redirect to dashboard (URL: http://localhost:8080/)
6. **Expected:** Dashboard shows statistics

### Test 1.3: Token Storage
1. After successful login, press F12 to open DevTools
2. Go to Application tab → Local Storage → http://localhost:8080
3. **Expected:** `token` key exists with JWT value (long string starting with "eyJ")

### Test 1.4: Protected Routes
1. While logged in, copy the current URL
2. Click logout (if available) or clear localStorage manually
3. Try to access http://localhost:8080/
4. **Expected:** Redirect to /auth login page

### Test 1.5: Logout
1. Login again
2. Click logout button (usually in header/sidebar)
3. **Expected:** Redirect to login page
4. **Expected:** Token removed from localStorage

**✅ PASS Criteria:** All 5 tests pass without errors

---

## 🏠 Module 2: Add Home Testing

### Test 2.1: Add Valid Home
1. Login and navigate to "Add Home" page
2. Fill in:
   - Home ID: `201`
   - Customer Name: `Test Customer`
   - Phone: `9999999999`
   - Set-Top Box ID: `STB-201`
   - Monthly Amount: `250`
3. Click "Add Home"
4. **Expected:** Success toast appears
5. **Expected:** Redirect to search page showing the new home
6. **Expected:** Home details displayed correctly

### Test 2.2: Duplicate Home ID
1. Go back to "Add Home"
2. Try to add same Home ID `201` again
3. **Expected:** Error toast: "A home with this ID already exists"
4. **Expected:** Form not submitted

### Test 2.3: Required Field Validation
1. Try to submit form with empty fields
2. **Expected:** Browser validation or error messages
3. **Expected:** Form not submitted

### Test 2.4: Dashboard Update After Add
1. Note current "Total Homes" count on dashboard
2. Add a new home (ID: `202`)
3. Navigate to dashboard
4. **Expected:** Total Homes count increased by 1
5. **Expected:** No page refresh needed

**✅ PASS Criteria:** All 4 tests pass, dashboard updates instantly

---

## 🔍 Module 3: Search Home Testing

### Test 3.1: Search Existing Home
1. Navigate to "Search Home" page
2. Enter Home ID: `101` (from seeded data)
3. Click Search
4. **Expected:** Home details displayed
5. **Expected:** Customer name, phone, STB ID, amount shown
6. **Expected:** Payment status shown (PAID or UNPAID)

### Test 3.2: Search Non-Existent Home
1. Enter Home ID: `99999`
2. Click Search
3. **Expected:** "Home Not Found" message
4. **Expected:** No error in console

### Test 3.3: Quick Search from Dashboard
1. Go to Dashboard
2. Use quick search box
3. Enter Home ID: `102`
4. Click Search
5. **Expected:** Redirect to search page with results

**✅ PASS Criteria:** All 3 tests pass, accurate data shown

---

## 💸 Module 4: Payment Toggle Testing (CRITICAL)

### Test 4.1: Mark as Paid
1. Search for home ID `103` (should be unpaid initially)
2. Note dashboard counts: Paid = X, Unpaid = Y
3. Click "Mark as Paid" button
4. **Expected:** Button changes/disables
5. **Expected:** Status changes to "PAID"
6. **Expected:** Paid date appears
7. **Expected:** Success toast appears
8. Go to Dashboard
9. **Expected:** Paid count = X + 1
10. **Expected:** Unpaid count = Y - 1
11. **Expected:** No page refresh needed

### Test 4.2: Mark as Unpaid
1. Search for same home ID `103` (now paid)
2. Note dashboard counts: Paid = X, Unpaid = Y
3. Click "Mark as Unpaid" button (❌ or similar)
4. **Expected:** Status changes to "UNPAID"
5. **Expected:** Paid date cleared
6. **Expected:** Success toast appears
7. Go to Dashboard
8. **Expected:** Paid count = X - 1
9. **Expected:** Unpaid count = Y + 1
10. **Expected:** No errors in console

### Test 4.3: Multiple Toggles
1. Toggle same home: Unpaid → Paid → Unpaid → Paid
2. **Expected:** Each toggle works smoothly
3. **Expected:** Dashboard updates each time
4. **Expected:** No duplicate API calls (check Network tab)

### Test 4.4: Different Homes
1. Mark home `104` as Paid
2. Mark home `105` as Paid
3. Mark home `106` as Unpaid
4. **Expected:** All operations work
5. **Expected:** Dashboard reflects all changes

**✅ PASS Criteria:** All toggles work bi-directionally, no errors

---

## 📊 Module 5: Dashboard Testing

### Test 5.1: Initial Load
1. Login and view dashboard
2. **Expected:** Total Homes count matches database
3. **Expected:** Paid count correct
4. **Expected:** Unpaid count correct
5. **Expected:** Total = Paid + Unpaid

### Test 5.2: Real-Time Updates
1. Note current counts
2. Add a new home
3. Return to dashboard
4. **Expected:** Total increased by 1
5. Mark a home as Paid
6. Return to dashboard
7. **Expected:** Paid +1, Unpaid -1
8. Mark same home as Unpaid
9. Return to dashboard
10. **Expected:** Paid -1, Unpaid +1

### Test 5.3: No Stale Data
1. Open dashboard in two browser tabs
2. In Tab 1: Mark home as Paid
3. In Tab 2: Refresh page
4. **Expected:** Both tabs show same data

**✅ PASS Criteria:** Dashboard always shows live data

---

## 📅 Module 6: Monthly Reports Testing

### Test 6.1: Filter by Month
1. Navigate to "Reports" page
2. Select current month and year
3. **Expected:** All homes for current month shown
4. Select previous month
5. **Expected:** Data changes (may be empty)

### Test 6.2: Filter by Status
1. Select current month
2. Filter: "Paid Only"
3. **Expected:** Only paid homes shown
4. Filter: "Unpaid Only"
5. **Expected:** Only unpaid homes shown
6. Filter: "All Homes"
7. **Expected:** All homes shown

### Test 6.3: Summary Cards
1. View reports with "All Homes"
2. **Expected:** Summary cards show:
   - Total Homes
   - Paid count
   - Unpaid count
   - Collected amount
3. **Expected:** Counts match table data

### Test 6.4: Data Accuracy
1. Count rows in table manually
2. Compare with summary card counts
3. **Expected:** Numbers match exactly

**✅ PASS Criteria:** Filters work, data accurate

---

## 📤 Module 7: Excel Export Testing

### Test 7.1: Export All Homes
1. Go to Reports page
2. Select current month
3. Filter: "All Homes"
4. Click "Export to Excel"
5. **Expected:** File downloads
6. **Expected:** Filename: `Cable_Payments_[Month]_[Year]_ALL.xlsx`
7. Open file
8. **Expected:** All columns present:
   - S.No, Home ID, Customer Name, Phone, STB ID, Amount, Status, Paid Date

### Test 7.2: Export Paid Only
1. Filter: "Paid Only"
2. Click "Export to Excel"
3. **Expected:** File downloads
4. **Expected:** Filename contains "PAID"
5. Open file
6. **Expected:** Only paid homes in file
7. **Expected:** Paid dates filled

### Test 7.3: Export Unpaid Only
1. Filter: "Unpaid Only"
2. Click "Export to Excel"
3. **Expected:** File downloads
4. **Expected:** Filename contains "UNPAID"
5. Open file
6. **Expected:** Only unpaid homes in file
7. **Expected:** Paid dates show "-"

### Test 7.4: Data Accuracy
1. Export all homes
2. Compare Excel data with screen data
3. **Expected:** All data matches exactly

**✅ PASS Criteria:** Excel exports work, data accurate

---

## 🔁 Module 8: State Synchronization Testing

### Test 8.1: Cross-Page Sync
1. Dashboard shows: Total=15, Paid=9, Unpaid=6
2. Go to Search, mark home as Paid
3. Go to Dashboard (don't refresh)
4. **Expected:** Counts updated
5. Go to Reports
6. **Expected:** Same counts shown

### Test 8.2: No Duplicate API Calls
1. Open DevTools → Network tab
2. Navigate to Dashboard
3. **Expected:** Only 1 call to `/api/dashboard/stats`
4. Mark payment as Paid
5. **Expected:** Only 1 call to `/api/payments/mark-paid`

### Test 8.3: Context Updates
1. Login
2. Check user info displayed (if any)
3. Logout
4. **Expected:** User info cleared
5. Login again
6. **Expected:** User info restored

**✅ PASS Criteria:** No stale state, efficient API usage

---

## ⚠️ Module 9: Error Handling Testing

### Test 9.1: Backend Down
1. Stop backend server
2. Try to login
3. **Expected:** Error message shown
4. **Expected:** App doesn't crash
5. Restart backend
6. Try again
7. **Expected:** Works normally

### Test 9.2: Network Errors
1. Open DevTools → Network tab
2. Set throttling to "Offline"
3. Try any action
4. **Expected:** Error message shown
5. Set back to "Online"
6. **Expected:** App recovers

### Test 9.3: Invalid Inputs
1. Try to add home with negative amount
2. Try to add home with invalid phone
3. **Expected:** Validation errors shown
4. **Expected:** No console errors

### Test 9.4: Console Errors
1. Open DevTools → Console
2. Perform all actions (login, add, search, toggle, export)
3. **Expected:** No red errors in console
4. **Expected:** Only info/log messages if any

**✅ PASS Criteria:** App handles errors gracefully

---

## 📋 FINAL CHECKLIST

After completing all tests, verify:

- [ ] ✅ Login works with valid credentials
- [ ] ✅ Invalid credentials show error
- [ ] ✅ Add Home creates new record
- [ ] ✅ Dashboard Total updates after add
- [ ] ✅ Search finds existing homes
- [ ] ✅ Search handles non-existent homes
- [ ] ✅ Mark as Paid works
- [ ] ✅ Dashboard Paid count increases
- [ ] ✅ Mark as Unpaid works
- [ ] ✅ Dashboard Unpaid count increases
- [ ] ✅ Dashboard updates without refresh
- [ ] ✅ Reports filter by month
- [ ] ✅ Reports filter by status
- [ ] ✅ Excel export downloads
- [ ] ✅ Excel data is accurate
- [ ] ✅ No console errors
- [ ] ✅ No popup errors
- [ ] ✅ UI unchanged from original

---

## 🐛 Bug Reporting Template

If you find any issues, report them as:

**Bug:** [Brief description]
**Module:** [Authentication/Dashboard/etc.]
**Steps to Reproduce:**
1. Step 1
2. Step 2
3. Step 3

**Expected:** [What should happen]
**Actual:** [What actually happened]
**Console Errors:** [Any errors from console]
**Screenshots:** [If applicable]

---

## ✅ Success Criteria

**Application is READY when:**
- All 9 modules pass their tests
- All 18 checklist items are checked
- No console errors during normal operation
- Dashboard updates in real-time
- Payment toggles work bi-directionally
- Excel exports contain accurate data
- UI remains unchanged from original design

**Test Duration:** Approximately 30-45 minutes for complete testing
