import { BilingualText } from "../types";

export interface DartCodeSnippet {
  fileName: string;
  architectureLayer: string;
  persistence: { label: string; detail: string };
  code: string;
  explanationTh: string;
  explanationEn: string;
}

export const SAMPLE_CODE_LABEL: BilingualText = {
  th: "โค้ดตัวอย่าง",
  en: "Sample code",
};

export const SAMPLE_CODE_NOTICE: BilingualText = {
  th: "เขียนขึ้นสำหรับ portfolio นี้เพื่ออธิบายแนวคิด ไม่ใช่โค้ดของบริษัทหรือโค้ดจริงในแอป",
  en: "Written for this portfolio to show the idea. It is not company code or the app's real source.",
};

export const DART_SNIPPETS: Record<string, DartCodeSnippet> = {
  "ncds-screening": {
    fileName: "risk_assessment_bloc.dart",
    architectureLayer: "Presentation (BLoC) & Domain Logic",
    persistence: {
      label: "MySQL via REST",
      detail: "Client-side scoring, server-side records",
    },
    explanationTh:
      "คิดคะแนนบนเครื่องทุกครั้งที่ค่าเปลี่ยน และส่งผลผ่าน REST API เฉพาะตอนกดบันทึก ถ้าส่งไม่สำเร็จ ผลยังอยู่บนหน้าจอให้กดส่งใหม่ ตัวอย่างนี้คิด 2 จาก 4 กลุ่มโรค และเกณฑ์เป็นค่าตัวอย่าง ห้ามใช้วินิจฉัยจริง",
    explanationEn:
      "Scores on the device whenever a value changes, and calls the REST API only when the record is saved. If sending fails, the result stays on screen to try again. This sample scores two of the four disease groups, and its thresholds are illustrative, not for clinical use.",
    code: `import 'package:equatable/equatable.dart';
import 'package:flutter_bloc/flutter_bloc.dart';

import 'assessment_repository.dart';

// --- DOMAIN ---
enum RiskTier { low, moderate, high }

typedef Vitals = ({int glucose, int systolic, int diastolic});
typedef Risk = ({
  int score,
  RiskTier tier,
  RiskTier diabetes,
  RiskTier hypertension,
});

/// Pure and on-device: the same vitals always give the same score.
Risk scoreRisk(Vitals v) {
  final diabetes = switch (v.glucose) {
    >= 126 => RiskTier.high,
    >= 100 => RiskTier.moderate,
    _ => RiskTier.low,
  };
  // Either number can raise the tier on its own.
  final hypertension = switch (v) {
    (glucose: _, systolic: >= 140, diastolic: _) ||
    (glucose: _, systolic: _, diastolic: >= 90) => RiskTier.high,
    (glucose: _, systolic: >= 130, diastolic: _) ||
    (glucose: _, systolic: _, diastolic: >= 85) => RiskTier.moderate,
    _ => RiskTier.low,
  };

  const baseScore = 1; // lifestyle questions
  final score =
      baseScore +
      switch (diabetes) {
        RiskTier.high => 6,
        RiskTier.moderate => 3,
        RiskTier.low => 0,
      } +
      switch (hypertension) {
        RiskTier.high => 5,
        RiskTier.moderate => 3,
        RiskTier.low => 0,
      };

  return (
    score: score,
    tier: switch (score) {
      >= 8 => RiskTier.high,
      >= 4 => RiskTier.moderate,
      _ => RiskTier.low,
    },
    diabetes: diabetes,
    hypertension: hypertension,
  );
}

// --- EVENTS ---
sealed class RiskAssessmentEvent {
  const RiskAssessmentEvent();
}

class UpdateVitalsEvent extends RiskAssessmentEvent {
  const UpdateVitalsEvent(this.vitals);
  final Vitals vitals;
}

class SubmitRecordEvent extends RiskAssessmentEvent {
  const SubmitRecordEvent();
}

// --- STATES ---
sealed class RiskAssessmentState extends Equatable {
  const RiskAssessmentState();
  @override
  List<Object?> get props => [];
}

class AwaitingVitalsState extends RiskAssessmentState {
  const AwaitingVitalsState();
}

class RiskEvaluatedState extends RiskAssessmentState {
  const RiskEvaluatedState(this.vitals, this.risk, {this.sendFailed = false});
  final Vitals vitals;
  final Risk risk;
  final bool sendFailed;
  @override
  List<Object?> get props => [vitals, risk, sendFailed];
}

class SubmittingRecordState extends RiskAssessmentState {
  const SubmittingRecordState(this.risk);
  final Risk risk;
  @override
  List<Object?> get props => [risk];
}

class RecordSubmittedState extends RiskAssessmentState {
  const RecordSubmittedState(this.risk);
  final Risk risk;
  @override
  List<Object?> get props => [risk];
}

// --- BLOC ---
class RiskAssessmentBloc
    extends Bloc<RiskAssessmentEvent, RiskAssessmentState> {
  RiskAssessmentBloc(this._repository) : super(const AwaitingVitalsState()) {
    on<UpdateVitalsEvent>(_onUpdateVitals);
    on<SubmitRecordEvent>(_onSubmitRecord);
  }

  final AssessmentRepository _repository; // REST API -> MySQL

  void _onUpdateVitals(
    UpdateVitalsEvent event,
    Emitter<RiskAssessmentState> emit,
  ) {
    // Values stay locked while a record is being sent.
    if (state is SubmittingRecordState) return;
    emit(RiskEvaluatedState(event.vitals, scoreRisk(event.vitals)));
  }

  Future<void> _onSubmitRecord(
    SubmitRecordEvent event,
    Emitter<RiskAssessmentState> emit,
  ) async {
    final current = state;
    // Also ignores a second tap: the state is no longer RiskEvaluated.
    if (current is! RiskEvaluatedState) return;

    emit(SubmittingRecordState(current.risk));
    try {
      await _repository.submit(current.vitals, current.risk);
      emit(RecordSubmittedState(current.risk));
    } on Exception {
      // Keep the result on screen so the volunteer can send it again.
      emit(RiskEvaluatedState(current.vitals, current.risk, sendFailed: true));
    }
  }
}`,
  },

  "pinto-app": {
    fileName: "hybrid_bridge_controller.dart",
    architectureLayer: "Platform Bridge & Event-Driven State",
    persistence: {
      label: "Profile API (REST)",
      detail: "Server-synced streak & profile state",
    },
    explanationTh:
      "สะพานสองทางระหว่างเมนูเว็บกับ Flutter ด้วย API ของ webview_flutter 4 เว็บส่งสินค้าเข้าตะกร้า native และ Flutter ส่งแต้ม Streak กลับไปเมื่อเช็กอินสำเร็จแล้วเท่านั้น",
    explanationEn:
      "A two-way bridge between the web menu and Flutter, on the webview_flutter 4 API. The page sends items to the native cart, and Flutter sends streak points back only after the check-in has gone through.",
    code: `import 'dart:async';
import 'dart:convert';

import 'package:webview_flutter/webview_flutter.dart';

import 'cart_bloc.dart';
import 'streak_bloc.dart';

class HybridBridgeController {
  HybridBridgeController({
    required this.webController,
    required this.cartBloc,
    required this.streakBloc,
  });

  static const _channel = 'FlutterNativeBridge';

  final WebViewController webController;
  final CartBloc cartBloc;
  final StreakBloc streakBloc;
  StreamSubscription<StreakState>? _streakUpdates;

  /// Call once, before loading the menu page.
  Future<void> attach() async {
    await webController.addJavaScriptChannel(
      _channel,
      onMessageReceived: (JavaScriptMessage message) =>
          _onWebMessage(message.message),
    );

    // The page hears about points only after the claim has succeeded.
    _streakUpdates = streakBloc.stream.listen((state) {
      if (state is StreakClaimedState) {
        _notifyWeb({'streakDays': state.days, 'points': state.points});
      }
    });
  }

  Future<void> detach() async {
    await _streakUpdates?.cancel();
    await webController.removeJavaScriptChannel(_channel);
  }

  // The page is remote content, so check the shape before using a message.
  void _onWebMessage(String raw) {
    final Object? message;
    try {
      message = jsonDecode(raw);
    } on FormatException {
      return;
    }

    // Only the id crosses the bridge; the native cart looks up the price.
    if (message case {'action': 'ADD_TO_CART', 'itemId': final String itemId}) {
      cartBloc.add(AddToCartEvent(itemId));
    }
  }

  Future<void> _notifyWeb(Map<String, Object?> profile) {
    final detail = jsonEncode(profile);
    return webController.runJavaScript(
      "window.dispatchEvent(new CustomEvent('PROFILE_SYNCED', { detail: $detail }));",
    );
  }
}`,
  },

  "pos-system": {
    fileName: "idempotent_pos_sync_queue.dart",
    architectureLayer: "Data Layer / Fault-Tolerant Persistence",
    persistence: {
      label: "SQLite queue",
      detail: "Idempotent retry on reconnect",
    },
    explanationTh:
      "บันทึกทุกรายการลง SQLite ก่อนส่ง และถือว่าสำเร็จเมื่อเซิร์ฟเวอร์ตอบรับเท่านั้น รายการที่ยังไม่สำเร็จจะรอในคิวให้ flush() ส่งซ้ำด้วย UUID เดิม เซิร์ฟเวอร์จึงตัดรายการซ้ำได้",
    explanationEn:
      "Every sale is written to SQLite before it is sent, and counts as done only when the server accepts it. Anything else waits for flush() to resend it with the same UUID, so the server can drop duplicates.",
    code: `import 'dart:convert';

import 'package:http/http.dart' as http;
import 'package:sqflite/sqflite.dart';
import 'package:uuid/uuid.dart';

enum CheckoutResult { committed, queued }

class IdempotentPosSyncQueue {
  IdempotentPosSyncQueue({
    required this.db,
    required this.httpClient,
    required this.endpoint,
  });

  final Database db;
  final http.Client httpClient;
  final Uri endpoint;

  Future<CheckoutResult> checkout(Map<String, Object?> order) async {
    // One UUID per sale, reused on every retry.
    final id = const Uuid().v4();
    final body = jsonEncode({...order, 'id': id});

    // 1. Save first, so a crash or a dropped network never loses the sale.
    await db.insert('pos_queue', {
      'id': id,
      'body': body,
      'status': 'PENDING',
      'created_at': DateTime.now().microsecondsSinceEpoch,
    });

    // 2. Then try to send it.
    return await _send(id, body)
        ? CheckoutResult.committed
        : CheckoutResult.queued;
  }

  /// Call on reconnect and at app start. Returns how many sales went through.
  Future<int> flush() async {
    final pending = await db.query(
      'pos_queue',
      where: 'status = ?',
      whereArgs: ['PENDING'],
      orderBy: 'created_at',
    );

    var sent = 0;
    for (final row in pending) {
      // Keep going on failure: one bad sale must not block the rest.
      if (await _send(row['id']! as String, row['body']! as String)) sent++;
    }
    return sent;
  }

  Future<bool> _send(String id, String body) async {
    try {
      final res = await httpClient
          .post(
            endpoint,
            headers: {
              'Content-Type': 'application/json',
              'Idempotency-Key': id,
            },
            body: body,
          )
          .timeout(const Duration(seconds: 10));

      // A 4xx or 5xx is not a sale. The row stays PENDING.
      if (res.statusCode < 200 || res.statusCode > 299) return false;
    } on Exception {
      return false; // Offline or timed out. The row stays PENDING.
    }

    await db.update(
      'pos_queue',
      {'status': 'COMMITTED'},
      where: 'id = ?',
      whereArgs: [id],
    );
    return true;
  }
}`,
  },
};
