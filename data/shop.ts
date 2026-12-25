export const SHOP = {
  /** false = show the "draft" strip and keep search engines away. Set to true only when the shop has confirmed the menu, allergens, prices and market days. */
  confirmed: false,
  /** false = the basket works but an order cannot be sent yet */
  takesOrders: false,
  /** Link to the shop's Facebook page: still to be given by the shop. The name is shown without a link until then. */
  facebook: { name: 'Watsamon Bunkhum', url: null as string | null },
  /** Postcodes the shop delivers to: still to be given by the shop */
  deliveryPostcodes: [] as string[],
};
