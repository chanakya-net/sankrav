// Product copy, buying questions and illustrative data live together.
export const products = [
  {
    id: 'identity',
    name: 'Identity',
    category: 'Single sign-on',
    audience: 'Application teams',
    title: 'One sign-in across your applications.',
    summary:
      'Give customers and employees one account for your applications. Manage sign-in centrally while each application controls its own permissions.',
    outcome: 'Add single sign-on to the applications you build.',
    intro:
      'Sankrav Identity is a standalone identity service for businesses building or operating multiple applications. Connect your web applications through OpenID Connect and manage sign-in, verification and sessions from one place.',
    capabilities: [
      [
        'Application registration',
        'Register each application with its own sign-in and sign-out addresses. Review changes before bringing a new application online.',
      ],
      [
        'Server approval',
        'Add the server that handles sign-in callbacks and account events. A second operator reviews its owner, addresses and certificate before an application can use it.',
      ],
      [
        'Account security',
        'Give users a central place to manage their account, set up multi-factor authentication and review signed-in devices.',
      ],
      [
        'Session management',
        'Review account activity and end a session when someone loses a device or leaves the organisation.',
      ],
      [
        'Application permissions',
        'Use the same identity across a customer portal, a support desk and internal tools. Each application decides what the person can see and do.',
      ],
    ],
    question: 'Can we keep our existing roles and permissions?',
    answer:
      'Yes. Identity verifies the person signing in. Your applications continue to decide who can access a workspace, approve a refund or view a report.',
    tour: 'One account, different permissions',
    steps: [
      [
        'Sign in to the customer portal',
        'Meera opens the customer portal. The portal asks Identity to verify her and starts a local session.',
        'Customer portal',
        'Signed in',
        'Sign-in method',
        'Password and MFA',
        'Application role',
        'Customer',
      ],
      [
        'Open the support centre',
        'The support centre recognises the same sign-in. It looks up Meera’s permissions and shows her own support requests.',
        'Support centre',
        'Signed in',
        'Sign-in method',
        'Existing session',
        'Application role',
        'Requester',
      ],
      [
        'Check a restricted application',
        'The finance application recognises Meera but finds no finance role. Her other applications are unaffected.',
        'Finance console',
        'Access denied',
        'Identity',
        'Verified',
        'Application role',
        'None',
      ],
    ],
  },
  {
    id: 'messages',
    name: 'Messages',
    category: 'WhatsApp and email',
    audience: 'Messaging teams',
    title: 'Manage messages across your applications.',
    summary:
      'Send WhatsApp updates and email confirmations from your own apps. Manage templates, track delivery and review spending by application.',
    outcome: 'Manage WhatsApp and email for your applications.',
    intro:
      'Connect your ordering, booking or billing applications to Sankrav Messages. Your business can manage transactional WhatsApp messages and email confirmations without maintaining separate delivery tools for each application.',
    capabilities: [
      [
        'Application controls',
        'Register sending applications separately. Set which business accounts and WhatsApp templates each one may use.',
      ],
      [
        'Templates and documents',
        'Prepare WhatsApp templates for approval. Send confirmations, receipts and links supplied by your applications.',
      ],
      [
        'Delivery history',
        'Follow a message from submission through provider updates. Distinguish an accepted request from a confirmed delivery or a failure.',
      ],
      [
        'Spend and reporting',
        'Review messaging usage and charges by application. Investigate differences between estimated costs and provider statements.',
      ],
    ],
    question: 'Who chooses the recipient and creates the invoice?',
    answer:
      'Your application chooses the recipient, records consent and prepares the invoice or link. Messages checks the sending rules, handles delivery and returns status updates to the application.',
    tour: 'Following an order confirmation',
    steps: [
      [
        'Submit the order update',
        'An ordering application requests a WhatsApp confirmation for an opted-in customer. Messages checks the application and template.',
        'Order #1042',
        'Submitted',
        'Source',
        'Ordering app',
        'Template',
        'Order confirmed',
      ],
      [
        'Check provider acceptance',
        'The provider accepts the request. The operations team can see the submission while it waits for a delivery report.',
        'Order #1042',
        'Accepted',
        'Channel',
        'WhatsApp',
        'Delivery',
        'Awaiting report',
      ],
      [
        'Confirm delivery',
        'A delivery update arrives. The team can trace the message to the ordering app and review its history.',
        'Order #1042',
        'Delivered',
        'Channel',
        'WhatsApp',
        'Delivery report',
        'Received',
      ],
    ],
  },
  {
    id: 'retail',
    name: 'Retail',
    category: 'Billing and inventory',
    audience: 'Retailers',
    title: 'See every sale and stock movement.',
    summary:
      'Run checkout, issue GST invoices and track inventory across stores. Reconcile payments and close each till at the end of the day.',
    outcome: 'Manage billing and stock across one store or many.',
    intro:
      'Sankrav Retail gives store owners and staff a shared view of sales, stock and payments. Use it independently for a single counter or manage multiple shops with separate stock and till records.',
    capabilities: [
      [
        'Point of sale',
        'Scan barcodes, apply discounts and issue GST invoices. With offline billing enabled, keep selling through a connection drop.',
      ],
      [
        'Purchasing and inventory',
        'Create purchase orders and receive stock by lot. Review quantities and expiry dates before placing your next order.',
      ],
      [
        'Customers and suppliers',
        'Track outstanding balances, record payments and review sales and returns against the right account.',
      ],
      [
        'Till management',
        'Record cash movements and compare expected cash with the closing count. Review each shop separately.',
      ],
    ],
    question: 'Can we start at one store and add others?',
    answer:
      'Yes. Start with the shop you want to bring online first. Each additional shop can maintain its own sales, till and inventory records.',
    tour: 'From a stock receipt to a sale',
    steps: [
      [
        'Receive stock',
        'The store receives a carton of coffee. Staff check the count against the purchase order before adding it to the shelf.',
        'Filter coffee · 250 g',
        '24 packs',
        'Opening stock',
        '12 packs',
        'Received',
        '12 packs',
      ],
      [
        'Bill two packs',
        'A cashier scans two packs at ₹240 each and records payment. The stock count follows the sale.',
        'Filter coffee · 250 g',
        '22 packs',
        'Quantity sold',
        '2 packs',
        'Invoice total',
        '₹480',
      ],
      [
        'Close the till',
        'The cashier compares cash on hand with the opening float and the cash sale. Both totals agree.',
        'Till balance',
        '₹1,480',
        'Opening float',
        '₹1,000',
        'Difference',
        '₹0',
      ],
    ],
  },
  {
    id: 'garage',
    name: 'Garage',
    category: 'Workshop management',
    audience: 'Workshop owners',
    title: 'Follow each repair from intake to handover.',
    summary:
      'Keep vehicle details, estimates, approvals and job history together. Give every shift the same view of the work still to do.',
    outcome: 'Manage workshop jobs that span shifts and days.',
    intro:
      'Sankrav Garage is a standalone job book for automotive workshops. Service advisers and mechanics can work from the same job card on a phone, from the first inspection through vehicle handover.',
    capabilities: [
      [
        'Vehicle intake',
        'Record the vehicle, customer concerns, inspection notes and photos when the vehicle arrives.',
      ],
      [
        'Estimates and approval',
        'List parts and labour, share an estimate and record the customer’s decision before work begins.',
      ],
      [
        'Work in progress',
        'Carry the same job card across shifts. Review outstanding work and previous notes when parts arrive.',
      ],
      [
        'Vehicle handover',
        'Check completed work and keep a history of the repair so the next adviser can see what happened.',
      ],
    ],
    question: 'Do we need a retail subscription for our workshop?',
    answer:
      'No. You can buy Garage on its own. It maintains workshop customers, staff and jobs independently of Retail.',
    tour: 'A repair across two shifts',
    steps: [
      [
        'Open the job card',
        'A car arrives with a brake noise. The adviser records the concern and adds inspection photos.',
        'Job card #1042',
        'Inspection',
        'Vehicle',
        'Maruti Swift',
        'Concern',
        'Brake noise',
      ],
      [
        'Get the estimate approved',
        'The mechanic recommends replacing the front pads. The customer approves the parts and labour before the shift ends.',
        'Job card #1042',
        'Approved',
        'Parts',
        'Front brake pads',
        'Labour',
        'Replacement',
      ],
      [
        'Hand the vehicle back',
        'The next shift sees the approved work and finishes the repair. The adviser records handover on the same job card.',
        'Job card #1042',
        'Handed over',
        'Repair',
        'Complete',
        'History',
        '2 shifts',
      ],
    ],
  },
]

export const connections = {
  id: 'connections',
  name: 'Application connections',
  category: 'Coming soon',
  title: 'Secure communication between applications.',
  summary:
    'We’re building a way for one application to request information or an action from another. Your business will decide which exchanges to allow.',
  tour: 'A proposed stock check',
  steps: [
    [
      'Request a parts check',
      'A workshop application could ask a separate inventory application whether front brake pads are in stock.',
      'Workshop → Inventory',
      'Request',
      'Item',
      'Front brake pads',
      'Action',
      'Check stock',
    ],
    [
      'Check the permission',
      'The inventory application would check whether this workshop is allowed to look up stock. The example permission covers availability only.',
      'Stock lookup',
      'Allowed',
      'Change stock',
      'Not allowed',
      'Read costs',
      'Not allowed',
    ],
    [
      'Return the result',
      'The workshop would see the availability it requested. Purchase costs and supplier records would stay in the inventory application.',
      'Inventory → Workshop',
      'Response',
      'Front brake pads',
      'In stock',
      'Stock reserved',
      'No',
    ],
  ],
}
