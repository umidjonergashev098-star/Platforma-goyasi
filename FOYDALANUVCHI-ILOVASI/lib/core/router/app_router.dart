import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../features/auth/login_screen.dart';
import '../../features/auth/otp_screen.dart';
import '../../features/auth/permissions_screen.dart';
import '../../features/auth/profile_setup_screen.dart';
import '../../features/business/business_detail_screen.dart';
import '../../features/business/business_list_screen.dart';
import '../../features/main/main_shell.dart';
import '../../features/notifications/notifications_screen.dart';
import '../../features/onboarding/onboarding_screen.dart';
import '../../features/search/search_screen.dart';
import '../../features/splash/splash_screen.dart';
import '../../features/statistics/statistics_screen.dart';
import '../../features/subscription/subscription_screen.dart';
import 'app_routes.dart';

export 'package:go_router/go_router.dart';

/// `go_router` provideri.
final Provider<GoRouter> appRouterProvider = Provider<GoRouter>((ref) {
  return GoRouter(
    initialLocation: AppRoutes.splash,
    routes: <RouteBase>[
      GoRoute(
        path: AppRoutes.splash,
        pageBuilder: (_, __) => _fade(const SplashScreen()),
      ),
      GoRoute(
        path: AppRoutes.onboarding,
        pageBuilder: (_, __) => _slide(const OnboardingScreen()),
      ),
      GoRoute(
        path: AppRoutes.login,
        pageBuilder: (_, __) => _slide(const LoginScreen()),
      ),
      GoRoute(
        path: AppRoutes.otp,
        pageBuilder: (BuildContext context, GoRouterState state) {
          final String phone = state.uri.queryParameters['phone'] ?? '';
          return _slide(OtpScreen(phone: phone));
        },
      ),
      GoRoute(
        path: AppRoutes.profileSetup,
        pageBuilder: (_, __) => _slide(const ProfileSetupScreen()),
      ),
      GoRoute(
        path: AppRoutes.permissions,
        pageBuilder: (_, __) => _slide(const PermissionsScreen()),
      ),
      GoRoute(
        path: AppRoutes.subscription,
        pageBuilder: (_, __) => _slide(const SubscriptionScreen()),
      ),
      GoRoute(
        path: AppRoutes.home,
        pageBuilder: (_, __) => _fade(const MainShell()),
      ),
      GoRoute(
        path: '${AppRoutes.business}/:id',
        pageBuilder: (BuildContext context, GoRouterState state) {
          return _slide(BusinessDetailScreen(businessId: state.pathParameters['id']!));
        },
      ),
      GoRoute(
        path: '${AppRoutes.category}/:id',
        pageBuilder: (BuildContext context, GoRouterState state) {
          return _slide(BusinessListScreen(categoryId: state.pathParameters['id']!));
        },
      ),
      GoRoute(
        path: AppRoutes.notifications,
        pageBuilder: (_, __) => _slide(const NotificationsScreen()),
      ),
      GoRoute(
        path: AppRoutes.search,
        pageBuilder: (_, __) => _slide(const SearchScreen()),
      ),
      GoRoute(
        path: AppRoutes.statistics,
        pageBuilder: (_, __) => _slide(const StatisticsScreen()),
      ),
    ],
  );
});

/// Fade o'tish (Splash/Home uchun).
CustomTransitionPage<void> _fade(Widget child) {
  return CustomTransitionPage<void>(
    child: child,
    transitionDuration: const Duration(milliseconds: 300),
    transitionsBuilder: (_, Animation<double> animation, __, Widget child) {
      return FadeTransition(opacity: animation, child: child);
    },
  );
}

/// Slide + Fade o'tish (TZ — ekranlar orasida 300ms).
CustomTransitionPage<void> _slide(Widget child) {
  return CustomTransitionPage<void>(
    child: child,
    transitionDuration: const Duration(milliseconds: 300),
    transitionsBuilder: (_, Animation<double> animation, __, Widget child) {
      final Animation<Offset> offset = Tween<Offset>(
        begin: const Offset(0.05, 0),
        end: Offset.zero,
      ).animate(CurvedAnimation(parent: animation, curve: Curves.easeOut));
      return FadeTransition(
        opacity: animation,
        child: SlideTransition(position: offset, child: child),
      );
    },
  );
}
