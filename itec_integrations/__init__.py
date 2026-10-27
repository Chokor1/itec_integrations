
__version__ = '0.0.1'


def _install_runtime_patches():
	"""Pricing Rule Apply On "Item Group and Brand"; hooks.py also applies it per
	request / job. Must never break the import (e.g. before erpnext is importable)."""
	try:
		from itec_integrations.pricing_rule_item_group_and_brand import apply

		apply()
	except Exception:
		pass


_install_runtime_patches()
