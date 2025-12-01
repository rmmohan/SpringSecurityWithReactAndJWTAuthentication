package com.rv.springsecuritywithreactandjwtauthentication.controller;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;

import com.rv.springsecuritywithreactandjwtauthentication.config.CustomUserDetails;

import lombok.AllArgsConstructor;

@Controller
@AllArgsConstructor
@RequestMapping("/")
public class IndexController {

	@GetMapping("/")
	public String showIndexPage(@AuthenticationPrincipal CustomUserDetails customUserDetails, Model model) {
		model.addAttribute("username", customUserDetails.getUsername());
		model.addAttribute("email", customUserDetails.getEmail());
		return "pages/index";
	}

	@GetMapping("/components")
	public String showComponentsPage(@AuthenticationPrincipal CustomUserDetails customUserDetails, Model model) {
		model.addAttribute("username", customUserDetails.getUsername());
		model.addAttribute("email", customUserDetails.getEmail());
		return "pages/components";
	}

	@GetMapping("/forms")
	public String showFormsPage(@AuthenticationPrincipal CustomUserDetails customUserDetails, Model model) {
		model.addAttribute("username", customUserDetails.getUsername());
		model.addAttribute("email", customUserDetails.getEmail());
		return "pages/forms";
	}

	@GetMapping("/icons")
	public String showIconsPage(@AuthenticationPrincipal CustomUserDetails customUserDetails, Model model) {
		model.addAttribute("username", customUserDetails.getUsername());
		model.addAttribute("email", customUserDetails.getEmail());
		return "pages/icons";
	}

	@GetMapping("/notifications")
	public String showNotificationsPage(@AuthenticationPrincipal CustomUserDetails customUserDetails, Model model) {
		model.addAttribute("username", customUserDetails.getUsername());
		model.addAttribute("email", customUserDetails.getEmail());
		return "pages/notifications";
	}

	@GetMapping("/tables")
	public String showTablesPage(@AuthenticationPrincipal CustomUserDetails customUserDetails, Model model) {
		model.addAttribute("username", customUserDetails.getUsername());
		model.addAttribute("email", customUserDetails.getEmail());
		return "pages/tables";
	}

	@PreAuthorize("hasRole('ADMIN')")
	@GetMapping("/typography")
	public String showTypographyPage(@AuthenticationPrincipal CustomUserDetails customUserDetails, Model model) {
		model.addAttribute("username", customUserDetails.getUsername());
		model.addAttribute("email", customUserDetails.getEmail());
		return "pages/typography";
	}
}