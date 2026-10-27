// Pricing Rule Apply On "Item Group and Brand", added by
// itec_integrations/pricing_rule_item_group_and_brand.py: the rule needs both the
// Item Groups and the Brands table.
const ITEC_GROUP_AND_BRAND = "Item Group and Brand";

frappe.ui.form.on("Pricing Rule", {
	setup(frm) {
		// ERPNext's UOM query looks the row up by the Apply On field, which this
		// Apply On does not name; give each table its own field.
		[["item_groups", "Item Group"], ["brands", "Brand"]].forEach(([table, apply_on]) => {
			const query = frm.fields_dict[table].grid.get_field("uom").get_query;
			frm.fields_dict[table].grid.get_field("uom").get_query = function (doc, cdt, cdn) {
				if (doc.apply_on !== ITEC_GROUP_AND_BRAND) return query(doc, cdt, cdn);
				return {
					query: "erpnext.accounts.doctype.pricing_rule.pricing_rule.get_item_uoms",
					filters: { value: locals[cdt][cdn][frappe.scrub(apply_on)], apply_on },
				};
			};
		});
	},
	// Runs after ERPNext's handler of the same name, which leaves both tables optional.
	toggle_reqd_apply_on(frm) {
		if (frm.doc.apply_on !== ITEC_GROUP_AND_BRAND) return;
		frm.toggle_reqd("item_groups", 1);
		frm.toggle_reqd("brands", 1);
	},
});
