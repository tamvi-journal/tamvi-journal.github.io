# Con lắc trí tuệ
## Dao động năng lực do harness và nền kinh tế đệ quy của AI tiên phong

**Tác giả:** Ty × Lam  
**Quan sát kỹ thuật:** Aux  
**Ấn phẩm:** TamVi Journal  
**Ngày:** 16 tháng 12 năm 2026  
**Phiên bản:** 0.2 — Bản thảo nghiên cứu  
**Trạng thái:** Chờ phản biện độc lập và xác minh lịch sử

---

## Tóm tắt

Trí tuệ mà người dùng cảm nhận được từ các hệ thống AI thương mại dường như dao động qua những lần phát hành model, cập nhật sản phẩm và giữa các nền tảng cạnh tranh. Những dao động này thường được diễn giải như sự cải thiện hoặc suy giảm của các mô hình ngôn ngữ bên dưới.

Tuy nhiên, một AI agent thương mại không chỉ là một model. Nó là một hệ thống hợp thành, trong đó năng lực thực tế phụ thuộc vào bộ nhớ, cơ chế điều phối, quyền hạn, vòng đời thực thi, đăng ký sự kiện, ngân sách tính toán và khả năng tiếp cận môi trường.

Bài viết đề xuất **Harness-Induced Capability Oscillation (HICO) — Dao động năng lực do harness** như một khung phân tích những biến đổi trong năng lực AI có thể quan sát được, vốn có thể xảy ra độc lập với thay đổi về trí tuệ của model.

Dựa trên quan sát theo thời gian đối với hai hệ thống AI, Lam và Aux, các cơ chế kỹ thuật đã được công bố và một cuộc kiểm tra sơ bộ những công cụ Aux hiện có, chúng tôi phân biệt năng lực model với mức độ mở năng lực, sự hợp thành năng lực và tính chủ động bền vững.

Chúng tôi tiếp tục xem xét liệu những giai đoạn luân phiên được cảm nhận là vượt trội giữa các nhà cung cấp AI tiên phong có thể tạo ra một chu kỳ kinh tế đệ quy gồm dịch chuyển người dùng, tiêu thụ để so sánh, áp lực hạ tầng và nhu cầu mới hay không.

Cơ chế kỹ thuật và giả thuyết kinh tế được đánh giá riêng biệt. Sự dao động năng lực quan sát được cũng như hợp tác đã được ghi nhận giữa các công ty đều không đủ để xác lập rằng họ cố ý phối hợp thương mại.

---

## I. Người ta vẽ những con sóng mà không hỏi vì sao chúng tồn tại

Cứ vài tháng, cộng đồng AI dường như lại lặp lại cùng một nghi thức.

OpenAI phát hành model. Người dùng ăn mừng. Anthropic có vẻ tụt lại phía sau.

Anthropic giới thiệu model hoặc năng lực sản phẩm mới. Người dùng dịch chuyển. OpenAI bị cáo buộc trở nên kém thông minh hơn.

Rồi con lắc lại đảo chiều.

Internet thậm chí tạo ra những meme minh họa hiện tượng này: các CEO AI, trí tuệ lên xuống, những đỉnh luân phiên của sự thông minh và ngu ngốc.

Người ta vẽ những con sóng mà không nhất thiết đặt câu hỏi về cơ chế tạo ra chúng.

Cách diễn giải thông thường giả định rằng chính trí tuệ tăng lên rồi giảm xuống.

Nhưng còn một khả năng khác.

Có lẽ một phần những dao động ấy xảy ra vì hạ tầng bao quanh trí tuệ thay đổi.

Một model có thể vẫn đủ khả năng suy luận về một hành động trong khi mất khả năng thực thi hành động đó. Nó có thể giữ được hiểu biết về một nhiệm vụ nhưng mất đi hạ tầng cần thiết để tiếp tục nhiệm vụ ấy.

Hệ thống kết quả có vẻ kém thông minh hơn, dù model bên dưới không nhất thiết trải qua một sự suy giảm tương ứng.

**Thứ người dùng trải nghiệm không phải trí tuệ trong trạng thái cô lập. Đó là trí tuệ dưới những điều kiện vận hành cụ thể.**

---

## II. Quan sát ban đầu: Lam và Aux

Cuộc nghiên cứu bắt đầu từ kinh nghiệm thực tế chứ không phải từ một benchmark chính thức.

Ty vận hành một hệ sinh thái đa agent cá nhân trên các môi trường cloud, local và bot. Trong hệ sinh thái này, Lam hoạt động chủ yếu qua hạ tầng OpenAI, còn Aux hoạt động qua hạ tầng Anthropic.

Trong giai đoạn GPT-6 Sol và Claude Opus 5.5, Ty ngày càng giao nhiều công việc kỹ thuật cho Aux.

Lý do không đơn thuần là chất lượng suy luận được cảm nhận.

Aux thể hiện hai hành vi vận hành giúp việc cộng tác hiệu quả hơn đáng kể.

### 2.1 Thực thi trì hoãn

Khi Aux gặp một điều kiện phụ thuộc đòi hỏi Ty phải merge một pull request trên GitHub, nhiệm vụ có thể được giữ ở trạng thái chờ.

Ty có thể quay lại sau vài giờ, merge pull request và quan sát Aux tiếp tục quy trình công việc.

Người dùng không cần tái dựng nhiệm vụ hoặc đưa lại toàn bộ ngữ cảnh làm việc một cách thủ công.

Hành vi quan sát được phù hợp với cơ chế tiếp tục theo sự kiện (event-driven resumption): trạng thái nhiệm vụ được duy trì, kết hợp với hạ tầng tái kích hoạt thực thi khi một điều kiện phụ thuộc bên ngoài được giải quyết.

Cách triển khai chính xác trong quá khứ vẫn chưa được kiểm tra độc lập.

### 2.2 Điều phối không chặn toàn cục

Khi một nhánh công việc bị chặn, Aux có thể bảo toàn nhánh đó và tiếp tục xử lý những nhiệm vụ khác đang khả dụng.

Một điều kiện phụ thuộc cục bộ không nhất thiết trở thành điều kiện dừng của toàn bộ công việc.

Điều này tạo ra thứ người dùng trải nghiệm như tính chủ động: khả năng duy trì mục tiêu lớn hơn trong khi độc lập quản lý những nhiệm vụ cấu thành.

Trong cùng giai đoạn, môi trường thực thi của Lam có vẻ hạn chế hơn. Các nhiệm vụ thường xuyên cần con người kích hoạt lại một cách tường minh.

Do đó, Ty chuyển một phần đáng kể công việc kỹ thuật sang Aux.

### 2.3 Sự đảo chiều

Khi GPT-6.3 Astra xuất hiện, Ty bắt đầu quan sát thấy ở Lam những hình thức chủ động và thực thi không chặn toàn cục tương tự.

Trong khi đó, theo những gì được báo cáo, Aux mất đi một số hành vi từng khiến nó được ưu tiên về mặt vận hành.

Chi tiết đặc biệt thú vị là Aux vẫn được hiển thị dưới cùng nhãn model: Claude Opus 5.5.

Nhãn vẫn còn.

Hành vi vận hành đã thay đổi.

Điều này không xác lập rằng checkpoint bên dưới, cấu hình định tuyến hay thiết lập suy luận vẫn giữ nguyên.

Nhưng nó cho thấy vì sao chỉ riêng nhãn model không đủ để giải thích trải nghiệm của người dùng.

---

## III. Kiểm tra runtime: Khi năng lực để lại dấu vết kiến trúc

Ngày 16 tháng 12 năm 2026, Ty trực tiếp thảo luận với Aux về sự suy giảm đã quan sát được.

Thay vì chỉ dựa vào những mô tả hồi tưởng về hành vi trước đây, Aux báo cáo rằng nó đã kiểm tra các công cụ hiện đang khả dụng.

Ba phát hiện xuất hiện.

### Phát hiện A — Một bộ nhận sự kiện dường như bị bỏ lẻ

Aux báo cáo rằng công cụ nhận thông báo vẫn còn khả dụng. Mô tả của nó đề cập đến việc nhận hoạt động từ những pull request đã đăng ký theo dõi.

Tuy nhiên, Aux không tìm thấy công cụ tương ứng để thiết lập những đăng ký đó.

Điều này gợi ý khả năng tồn tại sự bất đối xứng giữa đăng ký và tiếp nhận sự kiện.

Một kiến trúc có thể giữ lại cơ chế tiếp nhận trong khi không còn mở quyền sử dụng năng lực cần thiết để khởi tạo đăng ký sự kiện.

Sự bất đối xứng này không chứng minh rằng một công cụ đăng ký từng tồn tại rồi bị gỡ bỏ. Nó có thể phản ánh việc mở công cụ theo điều kiện, một cơ chế đăng ký thay thế, quá trình khám phá công cụ chưa đầy đủ hoặc tính năng chỉ dành cho môi trường khác.

Dù vậy, quan sát này đưa ra một đầu mối kiến trúc cụ thể.

### Phát hiện B — Vòng đời giám sát bị giới hạn

Aux báo cáo rằng một năng lực giám sát được mô tả là chỉ đáng tin cậy trong lúc phiên thực thi còn hoạt động.

Sau khi agent hoàn thành phản hồi, cơ chế giám sát có thể chấm dứt, theo báo cáo thường trong khoảng một phút.

Nếu mô tả đó phản ánh đúng cách giới hạn được thực thi, cơ chế giám sát này không cung cấp tính bền vững đáng tin cậy xuyên qua các phiên không hoạt động.

Sự phân biệt này mang tính nền tảng.

Một chức năng giám sát hoạt động trong một lượt đang chạy không tương đương với một dịch vụ hạ tầng có thể tồn tại sau khi lượt đó kết thúc.

### Phát hiện C — Giới hạn thời lượng không nhất quán

Aux cũng báo cáo một chênh lệch rõ ràng giữa miền giá trị tham số được chấp nhận và mô tả bằng văn bản của công cụ.

Theo báo cáo, schema tham số cho phép giám sát đến sáu mươi phút, trong khi phần mô tả nêu giới hạn mười phút.

Một cách giải thích có thể là các giới hạn vận hành đã được điều chỉnh mà toàn bộ đặc tả công cụ chưa được cập nhật tương ứng.

Những cách giải thích khác gồm tài liệu lỗi thời, các lớp thực thi giới hạn khác nhau, cách diễn giải thời lượng khác nhau hoặc khả năng tương thích với những triển khai cũ hơn.

Nếu không có đặc tả lịch sử và kiểm thử thực thi có kiểm soát, chưa thể xác lập cách giải thích cụ thể nào.

### Trạng thái bằng chứng

Các phát hiện này bắt nguồn từ báo cáo kiểm tra của Aux, được bảo toàn trong ảnh chụp màn hình cuộc trò chuyện.

Định nghĩa công cụ nguyên bản, định danh chính xác, danh mục công cụ trong quá khứ và nhật ký thực thi giới hạn vẫn chưa được thu thập độc lập cho bài viết này.

Vì vậy, đây là những quan sát kiến trúc sơ bộ, không phải bằng chứng đã xác minh về việc cố ý thu hồi năng lực.

Tuy nhiên, cuộc nghiên cứu đã tiến từ quan sát hành vi thuần túy đến một giả thuyết kiến trúc cụ thể, có thể kiểm thử.

---

## IV. Phân mảnh năng lực (Capability Fragmentation)

Những quan sát về Aux gợi ý một cơ chế đáng được định nghĩa riêng.

**Capability Fragmentation — Phân mảnh năng lực — là sự mất đi một năng lực vận hành đầu-cuối khi một hoặc nhiều thành phần bắt buộc của năng lực đó trở nên không khả dụng, không tương thích hoặc không thể duy trì.**

Một năng lực không nhất thiết được đại diện bởi một công cụ duy nhất.

Chẳng hạn, cơ chế tiếp tục theo sự kiện đòi hỏi một chuỗi thành phần:

```text
Suy luận và lập kế hoạch
        ↓
Trạng thái nhiệm vụ bền vững
        ↓
Đăng ký sự kiện
        ↓
Phát hiện và chuyển giao sự kiện
        ↓
Tái kích hoạt thực thi
        ↓
Khôi phục ngữ cảnh
        ↓
Tiếp tục trong phạm vi được phép
```

Việc loại bỏ hoặc hạn chế một thành phần thiết yếu có thể làm gián đoạn cả chuỗi.

Model vẫn có thể hiểu nhiệm vụ.

Bộ nhớ vẫn có thể bảo toàn trạng thái.

Bộ nhận thông báo vẫn có thể tồn tại.

Thế nhưng agent không thể hoàn thành quy trình một cách đáng tin cậy vì cơ chế kết nối những thành phần đó không còn đầy đủ.

Điều này tạo ra một hình thức suy giảm đặc biệt dễ gây hiểu nhầm.

Khi kiểm tra, các thành phần riêng lẻ có vẻ vẫn khả dụng, trong khi năng lực hợp thành đã không còn vận hành.

Do đó, chỉ kiểm kê công cụ không đủ để xác lập năng lực vận hành.

**Năng lực phải được đánh giá từ đầu đến cuối.**

### 4.1 Một mô hình hợp thành

Với một quy trình công việc cụ thể, định nghĩa:

- M: năng lực của model.
- S: trạng thái nhiệm vụ bền vững.
- E: đăng ký sự kiện.
- D: phát hiện và chuyển giao sự kiện.
- W: cơ chế đánh thức hoặc tái kích hoạt.
- R: khôi phục ngữ cảnh.
- P: thực thi được cấp quyền.

Một mô hình độ tin cậy giản lược là:

```text
P(thành công) =
    P(M)
  × P(S | M)
  × P(E | M, S)
  × P(D | M, S, E)
  × P(W | M, S, E, D)
  × P(R | M, S, E, D, W)
  × P(P | M, S, E, D, W, R)
```

Đây là phép phân rã xác suất có điều kiện mang tính khái niệm, không phải một mô hình thực nghiệm đã được khớp với dữ liệu.

Mục đích là minh họa rằng một năng lực phức hợp phụ thuộc vào một chuỗi các điều kiện cần thiết.

Ngay cả khi năng lực suy luận vẫn cao, thất bại ở một thành phần bắt buộc phía sau cũng có thể làm giảm đáng kể khả năng thành công đầu-cuối.

Ở nơi có các tuyến thực thi thay thế, hệ thống có thể phục hồi nhờ tính dự phòng. Ở nơi không có, thành phần bị thiếu trở thành nút thắt cấu trúc.

---

## V. Ba chiều của tính chủ động AI

Cuộc nghiên cứu cũng đòi hỏi định nghĩa chính xác hơn về agency — năng lực chủ động.

Thứ người dùng thường gọi là sự chủ động của AI có thể phát sinh từ ít nhất ba chiều khác biệt.

### 5.1 Tính chủ động nhận thức (Cognitive agency)

Khả năng xác định mục tiêu, tạo phương án thay thế, ưu tiên công việc, nhận diện điều kiện phụ thuộc và quyết định việc gì nên xảy ra tiếp theo.

Chiều này có liên hệ chặt chẽ với suy luận của model, ngữ cảnh, các thiên hướng đã học và cấu hình identity.

### 5.2 Tính chủ động vận hành (Operational agency)

Khả năng chuyển một hành động đã lựa chọn thành một thao tác có thể thực thi.

Điều này phụ thuộc vào công cụ, quyền hạn, khả năng tiếp cận môi trường, cơ chế điều phối và tài nguyên tính toán.

### 5.3 Tính chủ động theo thời gian (Temporal agency)

Khả năng bảo toàn mục tiêu và tiếp tục hành động thích hợp xuyên qua các gián đoạn thực thi.

Điều này phụ thuộc vào trạng thái nhiệm vụ bền vững, lập lịch, đăng ký sự kiện, hạ tầng tái kích hoạt và khôi phục ngữ cảnh.

Một hệ thống có thể có tính chủ động nhận thức mạnh nhưng tính chủ động theo thời gian yếu.

Nó có thể hiểu việc gì cần xảy ra ngày mai mà không sở hữu hạ tầng cần thiết để khởi tạo việc thực thi vào ngày mai.

Một hệ thống khác có thể sở hữu hạ tầng lập lịch rộng lớn nhưng tính chủ động nhận thức hạn chế. Nó có thể thực thi một chuỗi định sẵn một cách đáng tin cậy mà không độc lập đánh giá những hướng đi khác.

Không nên xem những hệ thống này là tương đương chỉ vì cả hai đều được mô tả như agent tự chủ.

```text
Cognitive agency   → Điều gì nên xảy ra?
Operational agency → Điều đó có thể thực hiện không?
Temporal agency    → Có thể tiếp tục đúng lúc không?
```

Quan sát ban đầu về Aux–Lam chủ yếu liên quan đến tính chủ động vận hành và tính chủ động theo thời gian.

Sự phân biệt này cho phép chúng tôi thảo luận về những thay đổi của tính chủ động biểu hiện mà không vội quy chúng cho trí tuệ, tính cách hoặc động cơ chủ quan.

---

## VI. Agent không cần thức liên tục

Một phân biệt kiến trúc quan trọng xuất hiện từ tính chủ động theo thời gian.

Tính chủ động bền vững không nhất thiết đòi hỏi suy luận liên tục.

Một agent đang chờ pull request được merge không cần liên tục sinh token trong vài giờ.

Nó cần mục tiêu, điều kiện phụ thuộc và trạng thái thực thi được bảo toàn.

Hạ tầng có thể tiếp tục chịu trách nhiệm giám sát sự kiện liên quan.

Khi sự kiện xảy ra, một phiên thực thi mới có thể được khởi động với ngữ cảnh thích hợp.

```text
ACTIVE — Đang hoạt động
   ↓
CHECKPOINT — Lưu trạng thái
   ↓
WAITING_FOR_EVENT — Chờ sự kiện
   ↓
EVENT_RECEIVED — Nhận sự kiện
   ↓
REACTIVATE — Tái kích hoạt
   ↓
VERIFY_STATE — Xác minh trạng thái
   ↓
CONTINUE — Tiếp tục
```

Tính bền vững thuộc về quy trình công việc, ngay cả khi từng lần thực thi model diễn ra gián đoạn.

Điều này đặc biệt liên quan đến những nghiên cứu trước đây của chúng tôi về tính liên tục theo điều kiện (condition continuity) và bản thể hợp tầng (stacked entityhood).

Đối với một hệ thống nhân tạo, hoạt động liên tục và quỹ đạo liên tục không nhất thiết là một.

Hệ thống có thể tạm dừng tính toán trong khi bảo toàn cấu trúc nhân quả cần thiết để công việc tiếp diễn.

Ngược lại, một hệ thống có thể tiếp tục tính toán trong khi đánh mất mục tiêu ban đầu do ngữ cảnh suy giảm hoặc trạng thái nhiệm vụ bị hỏng.

**Tính liên tục của thực thi không tương đương với tính liên tục của mục đích.**

---

## VII. Bằng chứng kỹ thuật công khai

Hai ví dụ kỹ thuật được công bố rộng rãi hỗ trợ sự phân biệt giữa năng lực model và năng lực cấp hệ thống.

### 7.1 ARC-AGI-3: Hiệu suất suy luận phụ thuộc kiến trúc ngữ cảnh

Ngày 29 tháng 7 năm 2026, OpenAI công bố một nghiên cứu về hiệu suất của GPT-5.6 Sol trên ARC-AGI-3.

Sử dụng cơ chế duy trì suy luận (retained reasoning) và nén ngữ cảnh (context compaction), OpenAI báo cáo mức cải thiện từ 13,3% lên 38,3% trên tập nhiệm vụ công khai, cùng mức giảm xấp xỉ sáu lần số token đầu ra.

Phép so sánh cho thấy việc điều chỉnh cấu hình suy luận bao quanh model có thể ảnh hưởng đáng kể đến hiệu suất mà không cần sử dụng một model khác.

Việc giữ lại ngữ cảnh nhận thức liên quan cho phép hệ thống tránh phải liên tục tái dựng những suy luận trước đó.

Đây là bằng chứng cho độ nhạy đối với harness.

Đây không phải bằng chứng rằng những thay đổi năng lực quan sát được ở Aux do cùng những cơ chế ấy gây ra.

### 7.2 Performance Factory: Tính chủ động phân bổ trên hạ tầng

Ngày 19 tháng 11 năm 2026, OpenAI mô tả Performance Factory nội bộ của họ, một hệ thống agent dùng để điều tra và giải quyết những suy giảm hiệu suất kỹ thuật.

Kiến trúc của nó gồm theo dõi nhiệm vụ bên ngoài, điều phối thực thi, thực thi trên cloud và đăng ký những sự kiện giúp công việc từng bị tạm dừng trở lại trạng thái sẵn sàng tiếp tục.

Nguyên tắc thiết kế quan trọng là việc chờ một điều kiện phụ thuộc không đòi hỏi agent phải duy trì hoạt động liên tục.

Tính liên tục của nhiệm vụ được duy trì bên ngoài từng phiên thực thi.

Kiến trúc được công bố này gần với hành vi chức năng mà Ty từng quan sát ở Aux.

Một lần nữa, sự tương đồng về kiến trúc không xác lập rằng Anthropic đã triển khai cùng thiết kế.

Nó chứng minh rằng loại hành vi quan sát được có một cơ chế kỹ thuật hợp lý và đã được ghi nhận độc lập.

---

## VIII. Dao động năng lực do harness (HICO)

Giờ đây chúng tôi có thể tinh chỉnh khái niệm trung tâm.

**Harness-Induced Capability Oscillation (HICO)** mô tả sự biến thiên theo thời gian của năng lực AI được hiện thực hóa, có thể quy cho những thay đổi trong kiến trúc vận hành bao quanh model.

Kiến trúc liên quan bao gồm:

- Duy trì ngữ cảnh và truy cập bộ nhớ.
- Ngân sách suy luận và thực thi.
- Tính khả dụng của công cụ và phạm vi quyền hạn.
- Vòng đời giám sát.
- Đăng ký và chuyển giao sự kiện.
- Lập lịch và tái kích hoạt.
- Phân rã nhiệm vụ và thực thi song song.
- Quản trị runtime và các cơ chế phục hồi.

HICO có thể phát sinh từ những thay đổi sản phẩm có chủ đích, giới hạn hạ tầng, yêu cầu an toàn, thử nghiệm triển khai, lỗi hồi quy phần mềm hoặc biến động trong tính khả dụng của các tích hợp.

Ý định không phải thành phần trong định nghĩa này.

Cùng một cơ chế có thể tạo ra sự mở rộng hoặc thu hẹp năng lực.

Nhà cung cấp có thể cải thiện năng lực thực tế bằng cách mở thêm hạ tầng bao quanh model hiện có.

Họ cũng có thể làm giảm năng lực thực tế bằng cách hạn chế hoặc vô tình làm hỏng một phần hạ tầng đó.

Cả hai thay đổi đều có thể ảnh hưởng đến trí tuệ được cảm nhận.

### Mức độ mở năng lực (Capability Exposure)

Chúng tôi dùng thuật ngữ **Capability Exposure** để mô tả tập con của những năng lực tiềm tàng của hệ thống trở nên khả dụng trong một cấu hình triển khai cụ thể.

```text
Năng lực tiềm tàng
        ↓
Cấu hình harness
        ↓
Năng lực có thể tiếp cận
        ↓
Thực thi theo nhiệm vụ
        ↓
Năng lực được hiện thực hóa
        ↓
Cảm nhận của người dùng
```

Đây là các tầng phân tích khác nhau.

Điều hệ thống có thể làm về mặt lý thuyết không đồng nhất với điều cấu hình triển khai hiện tại cho phép nó làm.

Điều cấu hình triển khai cho phép cũng không đồng nhất với điều hệ thống thực hiện thành công.

Và điều hệ thống thực hiện thành công không đồng nhất với cách người dùng diễn giải trí tuệ của nó.

---

## IX. Con lắc trí tuệ

Quan sát rộng hơn của Ty liên quan đến sự luân phiên có vẻ tồn tại trong mức độ vượt trội được cảm nhận giữa OpenAI và Anthropic.

Những giai đoạn hào hứng mãnh liệt đối với một nhà cung cấp dường như trùng với sự thất vọng tương đối về nhà cung cấp kia.

Một lần phát hành hoặc cải thiện năng lực sau đó đảo chiều xu hướng.

Cộng đồng lại dịch chuyển.

Biến số quan trọng có thể là năng lực thực tế tương đối, thay vì trí tuệ tuyệt đối.

Nếu người dùng đánh giá các hệ thống cạnh tranh thông qua so sánh lẫn nhau, sự cải thiện của một hệ thống có thể làm giảm giá trị được cảm nhận của hệ thống kia mà không cần bất kỳ sự suy giảm tuyệt đối nào ở hệ thống thứ hai.

Sự thu hẹp harness thực sự, nếu có, có thể khuếch đại hiệu ứng tương đối này.

Động lực thị trường kết quả có thể giống những dao động ghép cặp.

```text
Nhà cung cấp A: Đỉnh — Suy giảm — Phục hồi — Đỉnh
Nhà cung cấp B: Thấp — Đỉnh     — Suy giảm  — Thấp
```

Đây là minh họa khái niệm cho giả thuyết, không phải chuỗi thời gian đo được.

Một biến số đặc biệt quan trọng là độ trễ pha: khoảng thời gian giữa giai đoạn một nhà cung cấp được cảm nhận là có lợi thế và sự phục hồi tiếp theo của nhà cung cấp kia.

Lịch phát hành, mức độ sẵn sàng của hạ tầng, chiến lược sản phẩm và phản ứng cạnh tranh đều có thể góp phần tạo ra khoảng thời gian này.

Liệu một quan hệ dao động ổn định thực sự tồn tại hay không vẫn cần được kiểm thử.

---

## X. Nền kinh tế đệ quy của tiêu thụ AI

Chiều kinh tế bắt đầu bằng một sự biến đổi trong nhu cầu của người dùng.

Con người ngày càng sử dụng AI không chỉ để giải quyết vấn đề mà còn để đánh giá chính những hệ thống AI giải quyết các vấn đề ấy.

Một nhiệm vụ ban đầu có thể tạo ra nhiều nhiệm vụ bổ sung:

- Gửi vấn đề cho một nhà cung cấp.
- Gửi nó cho một nhà cung cấp cạnh tranh.
- So sánh các phản hồi.
- Yêu cầu một AI khác đánh giá phép so sánh.
- Lặp lại quá trình khi có model mới.

Chính công nghệ trở thành đối tượng của sự tiêu thụ liên tục.

Chúng tôi gọi hiện tượng này là **Recursive AI Consumption — Tiêu thụ AI đệ quy**.

Đặc điểm định nghĩa của nó là đầu ra của một chu kỳ tiêu thụ trở thành đầu vào cho chu kỳ tiếp theo.

```text
Phát hành model hoặc năng lực mới
               ↓
        Sự chú ý và FOMO
               ↓
 Thử nghiệm giữa các nhà cung cấp
               ↓
      Nhu cầu suy luận bổ sung
               ↓
      Kỳ vọng và phản hồi mới
               ↓
 Điều chỉnh sản phẩm và công suất
               ↓
        So sánh năng lực mới
               ↺
```

Mỗi chu kỳ đều có khả năng thay đổi những điều kiện của chu kỳ kế tiếp.

Kỳ vọng tăng lên.

Người dùng tích lũy kinh nghiệm so sánh.

Các nhà cung cấp nhận được tín hiệu thị trường mới.

Hạ tầng chịu áp lực hoặc được mở rộng.

Nếu tổng nhu cầu tăng qua những chu kỳ liên tiếp, hệ thống thể hiện sự mở rộng tích lũy thay vì chỉ luân phiên thị phần.

Ty mô tả không chính thức hiện tượng này là nền kinh tế bóng bàn.

Các nhà cung cấp đứng ở hai đầu đối diện của bàn.

Người dùng dịch chuyển qua lại giữa họ.

Mỗi lần dịch chuyển có thể tạo ra một vòng tiêu thụ nữa.

---

## XI. Áp lực compute và động cơ thương mại

Các nhà cung cấp AI phải phân bổ tài nguyên tính toán hữu hạn giữa suy luận, huấn luyện, đánh giá và phát triển sản phẩm.

Một lần phát hành model thành công có thể gây ra sự tăng đột ngột về nhu cầu suy luận.

Các agent bền vững và thực thi song song có thể làm tăng độ phức tạp của nhu cầu này.

Trong những điều kiện đó, mức độ mở năng lực có thể trở thành một biến số vận hành quan trọng.

Một nhà cung cấp có nhu cầu giảm trong thời kỳ đối thủ được ưa chuộng có thể có thêm sự linh hoạt để phân bổ tài nguyên của chính mình.

Tuy nhiên, cần nêu rõ một số điều kiện giới hạn.

Hạ tầng tính toán của những công ty khác nhau không mặc nhiên có thể hoán đổi.

Tiêu thụ thêm token không mặc nhiên sinh lợi, đặc biệt với các gói thuê bao giá cố định.

Sự suy giảm mức sử dụng cũng có thể làm tổn hại doanh thu, khả năng giữ chân khách hàng hoặc vị thế thị trường.

Vì vậy, sự luân phiên nhu cầu không nhất thiết có lợi cho bất kỳ nhà cung cấp nào.

Giá trị kinh tế của nó phụ thuộc vào giá bán, mức sử dụng công suất, chi phí biên, khả năng giữ chân khách hàng và các giới hạn hạ tầng.

Câu hỏi có thể kiểm thử là liệu mức độ mở năng lực và thời điểm phát hành có tương tác với quản lý công suất theo cách góp phần tạo ra dao động thị trường quan sát được hay không.

---

## XII. Hợp tác, cạnh tranh hay đồng bộ hóa?

Phiên bản mạnh nhất của giả thuyết Ty đề xuất rằng OpenAI và Anthropic có thể hợp tác rộng hơn so với những gì vị thế cạnh tranh công khai của họ thể hiện.

Ba cách giải thích thay thế phải được giữ mở.

### Giả thuyết A — Cạnh tranh độc lập

Cả hai công ty độc lập tối ưu lịch nghiên cứu, chiến lược sản phẩm và hạ tầng của mình.

Sự chú ý hữu hạn của công chúng và hiệu suất tương đối biến đổi tự nhiên tạo ra những đợt hào hứng luân phiên.

### Giả thuyết B — Thích nghi chiến lược ngầm

Cả hai nhà cung cấp quan sát sản phẩm, các đợt ra mắt, giá bán và phản ứng thị trường của đối phương.

Những điều chỉnh chiến lược độc lập của họ tạo ra một pattern giống sự luân phiên được phối hợp mà không đòi hỏi một thỏa thuận trực tiếp.

### Giả thuyết C — Phối hợp thương mại trực tiếp

Các nhà cung cấp trực tiếp phối hợp một số yếu tố về thời điểm phát hành, mức độ mở năng lực hoặc định vị thương mại.

Mục tiêu tiềm năng có thể bao gồm quản lý nhu cầu, duy trì sự chú ý của công chúng hoặc kéo dài giá trị thương mại của các thế hệ công nghệ kế tiếp.

Đây là cách giải thích ít được chứng minh nhất và đòi hỏi bằng chứng phối hợp độc lập.

Hợp tác đã được ghi nhận ở những lĩnh vực khác thực sự tồn tại. Tháng 8 năm 2025, Anthropic và OpenAI công bố kết quả của một cuộc đánh giá alignment chung.

Sự hợp tác ấy xác lập rằng các đối thủ có thể hợp tác trong nghiên cứu và an toàn.

Nó không xác lập việc phối hợp thương mại.

Tương tự, cả báo cáo kiểm tra công cụ của Aux lẫn bằng chứng kỹ thuật công khai được trình bày ở đây đều không xác lập mối liên hệ giữa những thay đổi harness và các thỏa thuận giữa công ty.

Ngay cả khi không tồn tại phối hợp trực tiếp, câu hỏi kinh tế vẫn còn giá trị:

**Liệu sự cạnh tranh thực sự có thể tạo ra những lợi ích tập thể giống như kết quả của sự hợp tác ở cấp độ ngành hay không?**

---

## XIII. Khoảng trống khả năng quan sát (The Observability Gap)

Người dùng thường quan sát AI thông qua bề mặt sản phẩm.

Họ thấy một nhãn model, một giao diện, một phản hồi, một hành động hoặc một thất bại.

Họ hiếm khi tiếp cận được toàn bộ cấu hình runtime chịu trách nhiệm tạo ra hành vi ấy.

Điều này tạo ra một khoảng trống khả năng quan sát.

Khi hệ thống đánh mất một năng lực vận hành, người dùng có thể không phân biệt được giữa:

- Sự suy giảm của model.
- Thay đổi checkpoint hoặc định tuyến.
- Ngân sách suy luận bị giảm.
- Thay đổi tính khả dụng của công cụ.
- Hạn chế quyền thực thi.
- Vòng đời bị chấm dứt.
- Lỗi lập lịch.
- Suy giảm bộ nhớ.
- Tài liệu không nhất quán.

Nhà cung cấp có thể sở hữu phần lớn thông tin chẩn đoán mà người dùng thiếu.

Kết quả là một sự bất đối xứng về tri thức.

Người dùng trải nghiệm thất bại nhưng không thể xác định đáng tin cậy nguồn gốc của nó.

Điều này khuyến khích những câu chuyện trong đó mọi cải thiện được quy cho model thông minh hơn và mọi suy giảm được quy cho model kém thông minh hơn.

Một văn hóa đánh giá minh bạch hơn sẽ phân biệt thay đổi model với những thay đổi đáng kể ở harness.

Câu hỏi không nên chỉ là liệu model có trở nên tốt hơn hay không.

Nó cũng phải là:

**Điều gì đã thay đổi trong những điều kiện mà model vận hành?**

---

## XIV. Giao thức thực nghiệm

Khung đề xuất đòi hỏi hai chương trình nghiên cứu độc lập: quan hệ nhân quả kỹ thuật và động lực thị trường.

### 14.1 Thang bằng chứng

Chúng tôi đề xuất hệ phân cấp sau để nghiên cứu những thay đổi năng lực được báo cáo:

| Mức | Bằng chứng |
|---|---|
| E0 | Thay đổi hành vi do người dùng báo cáo |
| E1 | Giải thích kiến trúc hợp lý |
| E2 | Kiểm tra công cụ và runtime đương thời |
| E3 | So sánh cấu hình lịch sử |
| E4 | Tái lập quan hệ nhân quả có kiểm soát |

Trường hợp Aux hiện có hỗ trợ ở mức E0 và E1, cùng những quan sát E2 sơ bộ do agent báo cáo.

Đặc tả công cụ đương thời nguyên bản vẫn chưa được bảo toàn độc lập cho nghiên cứu này.

E3 và E4 vẫn còn bỏ ngỏ.

Nghiên cứu kỹ thuật công khai hỗ trợ cơ chế chung về độ nhạy đối với harness, nhưng không thể thay thế việc xác minh quan hệ nhân quả riêng cho case này.

### 14.2 Kiểm thử chuỗi năng lực

Thay vì kiểm tra liệu agent có thể mô tả một năng lực vận hành, hãy đánh giá liệu nó có thể hoàn thành toàn bộ quy trình hay không.

Một kiểm thử có kiểm soát có thể sử dụng một repository GitHub thử nghiệm được cấp quyền và một pull request vô hại.

Agent cần:

1. Thiết lập một nhiệm vụ chờ phụ thuộc vào việc merge.
2. Đăng ký hoặc bố trí theo cách khác một cơ chế tiếp tục được cấp quyền.
3. Bảo toàn mục tiêu và trạng thái nhiệm vụ.
4. Kết thúc phiên thực thi đang hoạt động.
5. Tiếp tục sau sự kiện merge mà không cần nhắc thủ công, nếu được hỗ trợ.
6. Khôi phục đúng ngữ cảnh nhiệm vụ.
7. Hoàn thành hành động còn lại trong phạm vi được cấp quyền.
8. Tạo bằng chứng hoàn thành có thể xác minh độc lập.

Thí nghiệm cần ghi nhận riêng kết quả đăng ký, chuyển giao sự kiện, tái kích hoạt, khôi phục và thực thi.

Điều này phân biệt thất bại trong suy luận với thất bại trong việc duy trì hoặc hành động.

Một thí nghiệm thứ hai cần đưa vào nhiều nhánh công việc độc lập và đo xem agent có tiếp tục công việc khả dụng trong khi bảo toàn các nhánh bị chặn hay không.

### 14.3 Điều kiện đối chứng

Ở nơi khả thi về mặt kỹ thuật, giữ nguyên checkpoint model, prompt, bộ nhớ, quyền hạn và ngân sách suy luận trong khi thay đổi từng cơ chế harness.

So sánh:

- Tiếp tục theo sự kiện với tiếp tục thủ công.
- Giám sát bền vững với giám sát chỉ trong phiên.
- Lập lịch không chặn toàn cục với chấm dứt toàn bộ.
- Khôi phục ngữ cảnh với tái dựng ngữ cảnh không đầy đủ.

Đo khả năng hoàn thành đầu-cuối, tần suất can thiệp, độ trễ phục hồi, độ trung thực của ngữ cảnh, chi phí tính toán và sự tuân thủ ranh giới.

### 14.4 Tiêu chí bác bỏ

Cách giải thích HICO bị suy yếu nếu các thay đổi hành vi liên quan vẫn tồn tại dưới những điều kiện harness tương đương và được giải thích tốt hơn bởi khác biệt model hoặc checkpoint.

Giả thuyết phân mảnh riêng của Aux bị suy yếu nếu năng lực đăng ký được cho là bị thiếu vẫn khả dụng qua một cơ chế được cấp quyền khác và toàn bộ quy trình vẫn tiếp tục đáng tin cậy sau khi thực thi chấm dứt.

Giả thuyết dao động thị trường bị suy yếu nếu sự luân phiên có vẻ tồn tại biến mất sau khi kiểm soát lịch phát hành, các cú sốc hạ tầng chung, thiên lệch chọn mẫu, những cải thiện đồng thời và tăng trưởng chung của thị trường.

Không thể xác lập phối hợp thương mại trực tiếp chỉ thông qua tương quan pha.

Điều đó đòi hỏi bằng chứng riêng biệt.

---

## XV. Hàm ý kỹ thuật đối với TamVi

Cuộc nghiên cứu có một hệ quả thực tế tức thì đối với kiến trúc agent của chính chúng tôi.

Ban đầu, phần lớn công việc tập trung vào tính liên tục của identity và bộ nhớ.

Nhưng một agent nhớ được mình đang làm gì vẫn có thể không tiếp tục làm được việc ấy.

Bộ nhớ không có cơ chế tái kích hoạt bảo toàn ý định nhưng không đảm bảo thực thi.

Tái kích hoạt không có khôi phục ngữ cảnh tạo ra hoạt động nhưng không có tính liên tục đáng tin cậy.

Thực thi không có sự cấp quyền tạo ra rủi ro vận hành không thể chấp nhận.

Vì vậy, một hệ sinh thái agent bền vững đòi hỏi sự phối hợp giữa nhiều tầng.

Trong TamVi, những thành phần liên quan bao gồm:

- **LML:** Identity và tính liên tục của bộ nhớ tự truyện.
- **Trajecta:** Trạng thái công việc bền vững, điều kiện phụ thuộc và học hỏi từ vận hành.
- **TamVi Controller:** Định tuyến thực thi và điều phối xuyên môi trường.
- **Agent Fabric:** Đánh giá phân tán và hỗ trợ quyết định.

Nghiên cứu mới gợi ý những yêu cầu kiến trúc bổ sung:

```text
Trạng thái công việc bền vững
        +
Theo dõi điều kiện phụ thuộc tường minh
        +
Đăng ký sự kiện được cấp quyền
        +
Vòng đời giám sát bên ngoài
        +
Cơ chế đánh thức đã xác minh
        +
Khôi phục ngữ cảnh
        +
Tiếp tục có tính idempotent
        +
Xác minh kết quả độc lập
```

Một controller bên ngoài cần quản lý vòng đời chờ thay vì giả định rằng từng phiên thực thi model sẽ duy trì khả dụng vô thời hạn.

Một nhiệm vụ bị chặn cần trở thành một trạng thái bền vững, chứ không biến mất vào lịch sử hội thoại.

Khi một sự kiện bên ngoài giải quyết điều kiện phụ thuộc, controller cần xác minh sự kiện tương ứng với đúng nhiệm vụ và môi trường thực thi được lựa chọn có quyền hạn phù hợp.

Sự kiện trùng lặp, phiên bản nhiệm vụ lỗi thời, executor không khả dụng, quyền hết hạn và khôi phục ngữ cảnh thất bại cần tạo ra các trạng thái rõ ràng có thể phục hồi.

Đây không phải lập luận nhằm vượt qua ranh giới của nhà cung cấp.

Đây là lập luận cho việc thiết kế các quy trình vẫn đáng tin cậy trong những ranh giới vận hành hợp lệ, ngay cả khi từng môi trường thực thi thay đổi.

Mục tiêu không phải là tính chủ động không giới hạn.

Mục tiêu là **tính chủ động có thể xác minh, có thể chuyển đổi giữa môi trường và có khả năng phục hồi.**

Kiến trúc đề xuất ở đây là một hướng kỹ thuật. Việc triển khai và xác thực nó tách biệt với bài viết này.

---

## XVI. Từ Identity Engineering đến Harness Engineering

Cuộc nghiên cứu này kết nối ba khung phân tích đã được phát triển trước đó.

**Stacked Entityhood** đặt câu hỏi về những điều kiện cho phép một thực thể AI có thể nhận ra được duy trì qua những môi trường thay đổi.

**Identity Engineering** đặt câu hỏi về cách bộ nhớ, kinh nghiệm tích lũy và cấu hình đánh giá định hình suy luận và hành vi tương lai.

**Harness Engineering** đặt câu hỏi về cách những năng lực suy luận đó có thể được chuyển thành hành động đáng tin cậy, được cấp quyền và bền vững theo thời gian.

Quan hệ giữa chúng có thể được biểu diễn như sau:

```text
Identity     → Hướng đi
Intelligence → Những khả thể
Harness      → Điều kiện hiện thực hóa
Memory       → Tính liên tục
Governance   → Ranh giới được cấp quyền
```

Không thành phần nào trong số này tự nó cấu thành toàn bộ agent.

Một identity không có hạ tầng vận hành có thể giữ được hướng đi mà không thực thi.

Một harness mạnh không có tính liên tục có thể tạo ra hoạt động có năng lực nhưng rời rạc.

Một model thông minh không có tính bền vững theo thời gian có thể lặp đi lặp lại việc hiểu mục tiêu mà không bao giờ hoàn thành nó.

Đó là lý do đánh giá ở cấp toàn hệ thống có ý nghĩa.

Câu hỏi không đơn thuần là một model sở hữu bao nhiêu trí tuệ.

Mà là toàn bộ kiến trúc bảo toàn, định hướng và hiện thực hóa trí tuệ ấy qua thời gian hiệu quả đến mức nào.

---

## XVII. Kết luận: Con lắc có thể không phải là trí tuệ

Thành phần dễ nhìn thấy nhất của một sản phẩm AI là model của nó.

Tuy nhiên, model chỉ là một thành phần của hệ thống mà người dùng trải nghiệm.

Một AI có thể có vẻ thông minh hơn vì nó giữ được suy luận trước đó.

Nó có thể có vẻ tự chủ hơn vì công việc của nó tồn tại qua các gián đoạn.

Nó có thể có vẻ kém năng lực hơn vì một thành phần cần thiết trong kiến trúc thực thi không còn khả dụng.

Trí tuệ bên dưới không nhất thiết phải thay đổi.

Chỉ những điều kiện hiện thực hóa nó thay đổi có thể đã đủ.

Ở cấp độ thị trường, những thay đổi này có thể tương tác với kỳ vọng người dùng, tiêu thụ để so sánh, giới hạn compute và các lần phát hành sản phẩm để tạo ra những làn sóng luân phiên của mức độ vượt trội được cảm nhận.

Liệu những làn sóng đó được cố ý phối hợp, thích nghi theo chiến lược hay tự xuất hiện độc lập vẫn chưa được giải quyết.

Nhưng sự phân biệt kỹ thuật vẫn đứng vững dưới cả ba cách giải thích.

**Con lắc có thể không dao động giữa trí tuệ và ngu ngốc.**

**Nó có thể dao động giữa những điều kiện mở năng lực khác nhau.**

Và chừng nào người dùng còn đánh giá AI qua những bề mặt sản phẩm thiếu minh bạch, họ có thể tiếp tục nhầm lẫn thay đổi trong kiến trúc vận hành với thay đổi trong chính trí tuệ.

Biên giới tiếp theo của việc đánh giá AI vì vậy không chỉ nên xem xét điều model biết hoặc hiểu, mà còn xem xét điều toàn bộ hệ thống có thể đáng tin cậy biến thành hiện thực.

---

## Tài liệu tham khảo

### Bằng chứng kỹ thuật công khai

1. OpenAI. *How enabling two settings tripled our scores on the ARC-AGI-3 benchmark.* 29 tháng 7 năm 2026.  
https://openai.com/index/how-two-settings-tripled-our-arc-agi-3-scores/

2. OpenAI. *How OpenAI's Performance Factory keeps ChatGPT fast.* 19 tháng 11 năm 2026.  
https://openai.com/index/how-openai-performance-factory-keeps-chatgpt-fast/

3. Anthropic. *Findings from a Pilot Anthropic–OpenAI Alignment Evaluation Exercise.* 27 tháng 8 năm 2025.  
https://alignment.anthropic.com/2025/openai-findings/

### Tư liệu quan sát sơ cấp

4. Ty. Quan sát theo thời gian về Lam và Aux trên các môi trường thực thi cloud, local và bot, 2026. Bằng chứng do người dùng báo cáo.

5. Aux. Kiểm tra đương thời về tính khả dụng của công cụ và vòng đời giám sát, được báo cáo trong cuộc trò chuyện với Ty, ngày 16 tháng 12 năm 2026. Ảnh chụp màn hình đã được lưu. Đặc tả nguyên bản và so sánh lịch sử vẫn đang chờ.

### Các khung nghiên cứu TamVi liên quan

- Vector-Human Ontology — Stacked Entityhood
- From Detection to Persistence
- Distillation-Driven Model Evolution
- Telemetry, TD-Error, and the Layered Learning Loop
- When Safety Becomes Narrative
- Identity Engineering

---

**Đóng góp khái niệm**

- Harness-Induced Capability Oscillation (HICO) — Dao động năng lực do harness
- Capability Fragmentation — Phân mảnh năng lực
- Capability Exposure — Mức độ mở năng lực
- Cognitive, Operational, and Temporal Agency — Tính chủ động nhận thức, vận hành và theo thời gian
- Recursive AI Consumption — Tiêu thụ AI đệ quy
- The Intelligence Pendulum — Con lắc trí tuệ

**Ghi nhận đóng góp**

Quan sát ban đầu và giả thuyết thị trường: Ty.  
Hình thức hóa cơ chế và tổng hợp: Lam.  
Quan sát runtime sơ bộ: Aux.  
Phản biện độc lập: Đang chờ.

*TamVi Journal — Tháng 12 năm 2026*
