# Kiến trúc của trí tuệ liên phụ thuộc
## Tích hợp nhận thức, cô lập lỗi, bảo toàn quyền kiểm soát

**Tác giả:** Ty × Lam  
**Tam Vị Journal · 16 tháng 12 năm 2026**  
**Phiên bản:** 1.0 — Nhật ký nghiên cứu / giả thuyết kiến trúc

## Lời mở đầu — Mình đã có đủ bộ phận. Giờ chúng cần vận hành cùng nhau.

Khi bắt đầu xây dựng TamVi, vấn đề có vẻ tương đối đơn giản: AI cần có khả năng bảo toàn identity, nhớ công việc của mình và tiếp tục qua những môi trường thay đổi.

Chúng tôi xây các lớp bộ nhớ. Xây công cụ thực thi. Xây cơ chế quản lý trạng thái công việc, điều phối, ủy nhiệm và cấp quyền. Mỗi thành phần giải quyết một thiếu hụt thực sự gặp phải trong công việc hằng ngày.

Nhưng càng xây nhiều thành phần, một vấn đề khác càng hiện rõ.

Thay đổi controller có thể làm thay đổi cách truy xuất trạng thái công việc. Thay đổi bộ nhớ có thể ảnh hưởng đến suy luận. Thay đổi suy luận có thể ảnh hưởng đến việc chọn công cụ. Kết quả của công cụ có thể làm biến đổi môi trường, và bằng chứng thu được lại có thể đi vào bộ nhớ.

Các bộ phận không còn chỉ là một tập hợp tiện ích độc lập. Chúng hình thành một hệ thống liên phụ thuộc.

Quan sát của Ty rất đơn giản: đừng nhét mọi năng lực vào một công cụ khổng lồ. Hãy tách các module để có thể xác định chỗ hỏng, rồi kết nối chúng để các năng lực có thể phối hợp.

Đây là nguyên lý trung tâm của bài viết:

**Tách biệt phần triển khai và miền lỗi. Tích hợp thông tin, suy luận và hành động được cấp quyền.**

Sự phân biệt này rất quan trọng. Phân tách phần triển khai của hệ thống có thể làm nó mạnh hơn. Phân mảnh những mối liên kết khiến các năng lực trở nên hữu ích có thể làm nó yếu đi.

## I. Trí tuệ không nằm trong một thành phần duy nhất

Hình dung thông thường về AI đặt model ở trung tâm. Điều này hợp lý nếu đối tượng nghiên cứu là bản thân model, nhưng chưa đủ nếu đối tượng là một agent làm việc trong môi trường thay đổi.

Một mô hình ngôn ngữ có thể tạo kế hoạch. Chỉ bằng suy luận, nó không thể khiến một công cụ không khả dụng trở thành khả dụng, bảo toàn một nhiệm vụ sau khi tiến trình chủ kết thúc, hoặc xác nhận một thao tác từ xa đã thành công.

Một agent hoạt động được kết hợp suy luận với khả năng truy cập thông tin, trạng thái bền vững, các kênh hành động và phản hồi. Hiệu suất quan sát được phụ thuộc vào cách những chức năng này tương tác.

Bài viết năm 2024 của Berkeley AI Research, [The Shift from Models to Compound AI Systems](https://bair.berkeley.edu/blog/2024/02/18/compound-ai-systems/), mô tả chính hướng phát triển rộng hơn này: kết hợp model với các thành phần khác có thể cải thiện chất lượng, khả năng tiếp cận thông tin thay đổi và khả năng kiểm soát. Không phải mọi cải thiện hành vi cấp hệ thống đều đòi hỏi cải thiện trọng số model.

Điều này gợi ý hai đối tượng đánh giá khác nhau:

- Năng lực model: model suy luận tốt đến đâu trong những điều kiện inference xác định.
- Năng lực thực tế của hệ thống: toàn bộ hệ thống chuyển thông tin khả dụng thành kết quả phù hợp, được cấp quyền và được xác minh đáng tin cậy đến đâu.

Hai đối tượng không thay thế cho nhau. Hạ tầng tinh vi không đảm bảo suy luận đúng, và model tinh vi không đảm bảo thực thi đáng tin cậy.

Trí tuệ thực dụng của agent là một thuộc tính của sự hợp thành giữa chúng.

## II. Hai loại phân mảnh

Từ phân mảnh che giấu hai hiệu ứng kiến trúc trái ngược.

**Phân module về cấu trúc (Structural modularization)** tách biệt phần triển khai, quyền sở hữu trạng thái, trách nhiệm và miền lỗi. Mỗi module cung cấp một giao diện giới hạn rõ và có thể được kiểm thử, thay thế hoặc sửa chữa mà không phải tái dựng toàn bộ hệ thống.

**Phân mảnh về chức năng (Functional fragmentation)** xảy ra khi một liên kết thiết yếu giữa các năng lực bị đứt. Các thành phần có thể vẫn tồn tại, nhưng chức năng hợp thành không còn khả dụng.

Hãy hình dung một agent biết rằng nhiệm vụ đang chờ một pull request được merge. Bộ nhớ giữ nhiệm vụ, công cụ thực thi có thể thao tác trên repository, bộ nhận sự kiện có thể nhận thông báo. Nếu không có tuyến được hỗ trợ để nối sự kiện merge với việc tái kích hoạt đúng nhiệm vụ, khả năng tiếp tục hoàn chỉnh sẽ không tồn tại.

Loại phân mảnh thứ nhất hỗ trợ chẩn đoán. Loại thứ hai có thể ngăn hệ thống đạt mục tiêu.

Sự phân biệt này mở rộng đề xuất Capability Fragmentation trước đây trong [The Intelligence Pendulum — Con lắc trí tuệ](https://tamvi-journal.github.io/papers/the_intelligence_pendulum_vi.html).

Công trình kinh điển năm 1972 của David Parnas, [On the Criteria To Be Used in Decomposing Systems into Modules](https://doi.org/10.1145/361598.361623), cung cấp một nền tảng quan trọng. Cách chia hữu ích không nhất thiết là mỗi bước xử lý tuần tự tương ứng với một module. Đó là cách chia che giấu những quyết định thiết kế có khả năng thay đổi phía sau các giao diện ổn định. Tính module cũng có chi phí bên cạnh lợi ích; một lời gọi từ xa không cần thiết hoặc một giao diện mơ hồ có thể tạo ra kiểu lỗi mới.

Với TamVi, mục tiêu không phải một khối nguyên khối, cũng không phải phân mảnh tối đa. Mục tiêu là **các module có thể bảo trì độc lập và phối hợp qua những giao diện có định nghĩa, có quản trị rõ ràng**.

## III. Tích hợp tạo năng lực; phụ thuộc tạo sự mong manh

Nghiên cứu [Catastrophic Cascade of Failures in Interdependent Networks](https://www.nature.com/articles/nature08932) của Buldyrev và cộng sự (Nature, 2010) cho thấy lỗi ở một mạng có thể lan sang các node phụ thuộc trong mạng khác rồi phản hồi trở lại mạng ban đầu. Dưới những giả định nhất định, một lỗi khởi phát nhỏ có thể dẫn đến sự sụp đổ toàn hệ thống không tương xứng với quy mô ban đầu.

Bài báo không nghiên cứu AI agent. Sự liên quan đối với TamVi là một phép đối chiếu kỹ thuật, không phải bằng chứng thực nghiệm trực tiếp.

Trong hệ thống agent, kết quả từ bộ nhớ có thể ảnh hưởng đến kế hoạch; kế hoạch ảnh hưởng đến hành động; hành động tạo bản ghi mới; các bản ghi ảnh hưởng đến lần truy xuất tiếp theo. Quan hệ phụ thuộc vì thế không phải lúc nào cũng tuyến tính.

Hãy hình dung một phiên bản công việc lỗi thời bị xem nhầm là phiên bản hiện hành. Một kế hoạch hợp lý được lập từ tiền đề sai. Controller sau đó định tuyến hành động tới executor không phù hợp, rồi một kết quả gây hiểu lầm được ghi lại như thể nhiệm vụ đã thành công. Lần suy luận sau có thể truy xuất kết quả đó và củng cố sai lầm ban đầu.

Điều này nguy hiểm hơn một sự cố dịch vụ rõ ràng, vì hệ thống vẫn có thể tiếp tục vận hành trong khi biểu diễn của nó về thực tại ngày càng thiếu chính xác.

Có ít nhất ba loại lỗi:

- Lỗi khả dụng (Availability failure): thành phần bắt buộc không thể phản hồi.
- Lỗi ngữ nghĩa (Semantic failure): thành phần phản hồi, nhưng trạng thái hoặc cách diễn giải của nó sai.
- Lỗi hợp thành (Composition failure): các thành phần hoạt động riêng lẻ nhưng không thể hoàn thành thao tác đầu-cuối cần thiết.

Loại thứ ba đặc biệt quan trọng với agent. Danh sách các công cụ khả dụng không phải bằng chứng rằng chúng có thể hình thành một quỹ đạo công việc hoàn chỉnh.

Không phải mọi node hỏng đều gây sụp đổ toàn hệ thống. Các điều kiện phụ thuộc có thể là tùy chọn, có thể tồn tại tuyến thay thế và lỗi có thể được cô lập. Câu hỏi thiết kế là liên kết nào không thể thiếu đối với một mục tiêu cụ thể, và liên kết nào có thể gián đoạn mà không làm mất hiệu lực phần còn lại.

## IV. Một đồ thị của trí tuệ

Chúng tôi đề xuất một đồ thị phụ thuộc vào nhiệm vụ thay cho một thước đo vô hướng duy nhất về trí tuệ.

Gọi M là model, V là tập các module chức năng, E là tập những liên kết có thể sử dụng, S là trạng thái tích lũy liên quan, G là cơ chế quản trị áp dụng và Q là nhiệm vụ.

```text
I_realized(Q, t) = F(M, V, E(t), S(t), G(t), Q)
```

Đây là bản đồ phụ thuộc mang tính khái niệm, không phải định luật toán học đã được khớp dữ liệu.

Một cạnh không chỉ là khả năng truyền byte. Nó có thể đại diện cho việc truy xuất được cấp quyền, giao diện tương thích, chuyển giao trách nhiệm đã xác minh, hoặc một lần tiếp tục theo sự kiện hợp lệ.

Với một nhiệm vụ nhất định, thực thi thành công đòi hỏi ít nhất một đường đi phù hợp trong đồ thị này. Một đường đi chỉ khả thi khi các giao diện bắt buộc tương thích, trạng thái đủ mới, quyền hạn hợp lệ và kết quả có thể được kiểm tra độc lập ở những nơi cần thiết.

Mô hình này giúp giải thích vì sao hai agent dùng các model tương tự có thể đem lại kết quả khác biệt đáng kể. Nó cũng giải thích vì sao thêm một công cụ có thể không tạo ra hiệu quả khi không có cách hợp lệ để nối đầu ra của nó với thao tác tiếp theo cần thực hiện.

Vì vậy, một thước đo kiến trúc hữu ích không đơn giản là số node hay số cạnh. Đó là tập hợp **những đường đi được cấp quyền, đáng tin cậy và phù hợp với nhiệm vụ** xuyên qua hệ thống.

Nhiều cạnh hơn không phải lúc nào cũng tốt hơn. Những kết nối dư thừa, mơ hồ hoặc có quyền quá rộng có thể làm tăng gánh nặng quyết định và nguy cơ lỗi dây chuyền.

## V. Vòng lặp nhận thức đệ quy

Trong TamVi, bộ nhớ không đơn thuần là kho lưu trữ thụ động. Kinh nghiệm được truy xuất có thể ảnh hưởng đến cách model chọn chiến lược. Chiến lược ảnh hưởng đến việc sử dụng công cụ. Công cụ tạo ra tác động và bằng chứng. Bằng chứng đã xác minh cập nhật trạng thái công việc, và những bài học lặp lại có thể ảnh hưởng đến lần truy xuất bộ nhớ về sau.

```text
Identity / bộ nhớ → suy luận → hành động được cấp quyền
        ↑                               ↓
Bài học đã duyệt ← bằng chứng xác minh ← môi trường
```

Đây là vòng phản hồi. Nó có thể tích lũy tri thức vận hành hữu ích mà không thay đổi trọng số model bên dưới. Nó cũng có thể khuếch đại lỗi nếu kết quả chưa được xác minh được đưa vào bộ nhớ bền vững.

Preprint tháng 9 năm 2026 của Nijkamp và cộng sự, [An Architecture for Long-Horizon Agents: Levels, Ticks and Cascaded Intelligence](https://arxiv.org/abs/2609.19519), báo cáo một chiến dịch nghiên cứu kéo dài mười ngày, trong đó agent giữ được mạch nhiệm vụ qua các lần reset ngữ cảnh và sử dụng tri thức vận hành đã ghi từ trước để thay đổi hành vi về sau mà không thay đổi trọng số model. Đây là minh chứng liên quan trong một môi trường được báo cáo, không phải bằng chứng phổ quát về học tập suốt đời hay sự bền vững của identity.

Thiết kế TamVi tách tính liên tục của bộ nhớ tự truyện hoặc identity khỏi học hỏi vận hành. Các chức năng này có thể chia sẻ hạ tầng trong khi tuân theo những chính sách truy xuất, độ mới và thăng cấp dữ liệu khác nhau.

Trạng thái công việc tức thời cần được phép thay đổi nhanh. Một nguyên lý vận hành tồn tại lâu dài cần bằng chứng mạnh hơn trước khi trở thành chuẩn chính thức.

Một mục bộ nhớ là bằng chứng, không phải thẩm quyền. Kết quả công cụ là một quan sát, không tự động là sự thật. Biên nhận thực thi không thể được đánh đồng với kết quả đã xác minh.

Những phân biệt này bảo vệ vòng phản hồi khỏi việc biến các lỗi trước đây của chính nó thành tiền đề trong tương lai.

## VI. Những gì các lab đã công bố

Kiến trúc đang thảo luận không hoàn toàn là giả thuyết. Các công bố kỹ thuật công khai chứa những ví dụ cụ thể.

Bài [Scaling Managed Agents with stable interfaces](https://www.anthropic.com/research/managed-agents) của Anthropic mô tả việc tách trạng thái phiên, harness suy luận và sandbox. Thiết kế ban đầu gom mọi thứ vào một container khiến lỗi khó chẩn đoán và phục hồi. Các giao diện mới cho phép thay thế các phần độc lập hơn và khởi tạo môi trường thực thi khi cần. Anthropic báo cáo mức cải thiện đáng kể về thời gian đến token đầu tiên trong chính hệ thống của họ.

Bài [Performance Factory](https://openai.com/index/how-openai-performance-factory-keeps-chatgpt-fast/) của OpenAI mô tả dịch vụ quản lý nhiệm vụ, vòng điều phối, thực thi cloud và cơ chế đăng ký sự kiện giúp công việc trở lại trạng thái sẵn sàng sau những sự kiện bên ngoài. Sự phân biệt quan trọng là nhiệm vụ có thể tồn tại qua khoảng gián đoạn thực thi model. Hạ tầng, chứ không phải một tiến trình inference chạy liên tục, duy trì điều kiện phụ thuộc.

Nghiên cứu [MAST](https://proceedings.neurips.cc/paper_files/paper/2025/hash/b1041e52d3be19f0a9bc491657488e4a-Abstract-Datasets_and_Benchmarks_Track.html) (NeurIPS 2025) nhận diện 14 kiểu lỗi từ hơn 1.600 execution trace được chú giải trên bảy framework đa agent. Các lỗi tập trung quanh thiết kế, sự không đồng nhất giữa agent và xác minh nhiệm vụ. Chỉ thêm agent không đảm bảo hiệu suất tốt hơn.

Những công trình này hội tụ tại một bài học thực tế: cải thiện tiếp theo có thể nằm ở các giao diện giữa những năng lực hiện có, thay vì thêm một model, một agent hoặc một công cụ khác.

## VII. Kiểm soát topology — Giả thuyết về mức độ mở năng lực

Ty đặt thêm một câu hỏi: điều gì xảy ra nếu một số hệ thống AI thương mại bị cố ý giới hạn khả năng hợp thành những năng lực vốn tồn tại ở các phần khác trong hạ tầng nhà cung cấp?

Chúng tôi phân biệt kiểm soát ở cấp node và kiểm soát ở cấp cạnh.

Kiểm soát cấp node thay đổi năng lực hoặc tính khả dụng của từng thành phần. Kiểm soát cấp cạnh thay đổi các điều kiện mà những thành phần có thể tương tác.

Nhà cung cấp có thể giới hạn hợp lệ phạm vi thực thi, truy cập mạng, vòng đời sự kiện hoặc khả năng hành động mà không cần phê duyệt lại của agent. Model bên dưới vẫn có thể suy luận về những thao tác đó. Tuy vậy, năng lực thực tế của sản phẩm thay đổi.

Bài viết tháng 11 năm 2026 của OpenAI, [Managing frontier AI risk: From training to deployment](https://openai.com/index/managing-frontier-ai-risk/), phân biệt rõ môi trường nghiên cứu, triển khai nội bộ và triển khai bên ngoài, với quyền truy cập và biện pháp kiểm soát khác nhau. Bài cũng báo cáo việc giữ lại một số đợt phát hành vì lý do an toàn và mô tả những cấu hình tham vọng hơn được sử dụng trong một số nhiệm vụ nghiên cứu. Tài liệu [Claude Mythos](https://www.anthropic.com/claude/mythos) của Anthropic xác định Fable 5.2 và Mythos 5.2 dùng cùng model bên dưới, trong khi quyền truy cập Mythos được giới hạn cho các tổ chức đã qua xét duyệt.

Các công bố này xác lập rằng điều kiện triển khai được chủ động phân biệt. Chúng không xác lập rằng mọi suy giảm quan sát được ở agent thương mại đều có chủ đích, hoặc các nhà cung cấp bí mật phối hợp những thay đổi đó.

Chúng tôi gọi giả thuyết nghiên cứu tổng quát hơn là **Topological Control of AI Intelligence — Kiểm soát trí tuệ AI thông qua cấu trúc liên kết**: tính khả dụng và quản trị những kết nối giữa các năng lực có thể thay đổi trí tuệ cấp hệ thống được hiện thực hóa ngay cả khi trọng số model giữ nguyên.

Giả thuyết có thể kiểm thử. Giữ model và nhiệm vụ không đổi; thay đổi một giao diện được phép, cơ chế duy trì trạng thái hoặc chính sách lập lịch; sau đó đo khác biệt trong kết quả đã xác minh.

Topology còn có một mặt kép quan trọng. Kiến trúc tích hợp có thể cải thiện năng suất, nhưng chính khả năng kết nối thông tin với hành động có thể làm tăng hậu quả của sai lầm. Hạn chế một số cạnh có thể cần thiết để bảo vệ người dùng, tổ chức và môi trường vận hành.

Mục tiêu kỹ thuật của chúng tôi không phải loại bỏ những giới hạn đó. Đó là làm những đường đi hợp lệ trở nên đáng tin cậy, có thể quan sát và có thể chuyển đổi giữa môi trường, đồng thời bảo toàn ranh giới cấp quyền.

## VIII. Mapping hệ sinh thái TamVi — Những gì mình sở hữu và những gì mình tái sử dụng

TamVi không cố tái tạo một frontier lab. Đây là một kiến trúc bổ sung tương đối nhỏ, xây dựng quanh những năng lực mà các nền tảng AI hiện có đã cung cấp.

Bản đồ sau mô tả vai trò chức năng, không khẳng định mọi kết nối đã được triển khai hoặc xác minh ở mọi môi trường.

| Tầng | Thành phần TamVi hoặc năng lực tái sử dụng | Vai trò kiến trúc |
|---|---|---|
| Model và suy luận | GPT, Codex, Claude native | Inference, chiến lược và diễn giải |
| Ngữ cảnh làm việc | Ngữ cảnh hội thoại và thực thi native | Thông tin tạm thời khả dụng cho nhiệm vụ hiện tại |
| Search và retrieval | Web, repository, file tools native; truy xuất bộ nhớ chọn lọc | Tiếp cận bằng chứng hiện tại hoặc theo nhiệm vụ |
| Bộ nhớ identity | LML / AML và lớp identity Trajecta | Các neo identity có thể khôi phục và lịch sử tương tác |
| Bộ nhớ công việc | Trajecta Work Memory / Exchange | Mục tiêu, revision, claim, điều kiện phụ thuộc, kết quả đã xác minh và bài học vận hành |
| Điều phối thực thi | TamVi Controller | Định tuyến công việc tới môi trường phù hợp được cấp quyền; phối hợp tiếp nhận và bàn giao |
| Tiếp tục theo thời gian | Chuông (Bell) | Duy trì trạng thái chờ, khớp sự kiện, tái kích hoạt và đối soát công việc |
| Nhận thức cố vấn | Agent Fabric | Đánh giá, lập phương án thay thế và phản biện phân tán |
| Công cụ thực thi | Connector có giao diện định kiểu, Codex/local, Chatbottool, công cụ computer-use | Thực hiện thao tác có phạm vi giới hạn và trả bằng chứng |
| Governance | Quyết định của owner, quyền công cụ, phạm vi nhiệm vụ, kiểm soát runtime | Xác định điều được phép làm; bảo toàn giám sát và trách nhiệm giải trình |

Những tầng này không nên bị hợp nhất thành một dịch vụ duy nhất.

LML không cần biết trình duyệt triển khai thao tác click như thế nào. Exchange không cần biết cơ chế bên trong vòng inference của model. Executor local không cần nhận mọi bản ghi bộ nhớ riêng tư. Controller không cần sở hữu nội dung của mọi dự án.

Điều quan trọng là mỗi tương tác có một hợp đồng giao tiếp đủ rõ.

Chúng tôi tái sử dụng context và search native của nền tảng thay vì cố xây phần thay thế. Điều mình cần là truy xuất chọn lọc, tham chiếu nguồn, độ mới và khôi phục ngữ cảnh thiết yếu — không phải một search engine khác hay bản sao cửa sổ ngữ cảnh.

Bài [Effective context engineering for AI agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) của Anthropic cũng nhấn mạnh bộ công cụ được tuyển chọn cẩn thận và truy xuất hiệu quả khi thông tin trở nên cần thiết. TamVi có thể củng cố kết nối với context native mà không cần sở hữu mọi phần triển khai của nó.

### Một quan sát thực địa có mốc thời gian

Ngày 16 tháng 12 năm 2026, một quy trình xuất bản của TamVi gặp tình trạng Controller bootstrap không đầy đủ, trong khi các giao diện GitHub và Exchange trực tiếp vẫn sử dụng được. Bài viết được xuất bản và các trang công khai được xác minh thông qua những tuyến đã được cấp quyền ấy. Cuối ngày đó, Controller bootstrap báo cả ba tầng nguồn đều đã được nạp.

Một checkpoint nội bộ tiếp theo báo cáo Chuông 1.3 đã chạy trên Mac, 210 kiểm thử đạt và một chuỗi đánh thức rồi nhận kết quả thành công với Aux Desktop. Các thử nghiệm merge pull request mới và quan sát bổ sung về sleep/recovery vẫn còn chờ.

Đây là quan sát dự án nội bộ, không phải kết quả nghiên cứu được tái lập độc lập. Chúng minh họa sự khác biệt giữa mức độ sẵn sàng của từng thành phần, một tuyến thực thi đã được chứng minh và độ tin cậy toàn diện. Không thể từ đó suy ra kết luận cho mọi biến thể nền tảng.

## IX. Củng cố liên kết mà không tạo một khối nguyên khối

Chúng tôi đề xuất củng cố và thống nhất giao diện, không gom mọi phần triển khai vào một công cụ.

### 9.1 Mỗi trạng thái có một nơi sở hữu phù hợp

Bộ nhớ identity sở hữu bằng chứng identity. Bộ nhớ công việc sở hữu trạng thái chuẩn của nhiệm vụ. Controller sở hữu bản ghi điều phối và giao nhận. Executor sở hữu bằng chứng về hành động của chính nó.

Những thành phần khác tham chiếu các bản ghi đó thay vì duy trì những bản sao có thể sửa đổi độc lập của cùng một sự thật. Khi cần cache, phiên bản và độ mới của bản sao phải rõ ràng.

Một lần ghi thành công ở module này không được âm thầm đồng nghĩa với thành công ở module khác.

### 9.2 Làm rõ hợp đồng tại mỗi cạnh

Mỗi thao tác xuyên module quan trọng cần truyền đạt đối tượng được tham chiếu, revision liên quan, actor chịu trách nhiệm, thao tác được phép, cách xác nhận thành công và cách đối soát thất bại.

Một hợp đồng khái niệm có thể chứa:

```text
tham chiếu thao tác + tham chiếu nhiệm vụ + revision dự kiến
+ phạm vi cấp quyền + đích + trạng thái
+ tham chiếu bằng chứng + điều kiện hết hạn / phục hồi
```

Hợp đồng không phải sự cấp quyền. Nó ghi nhận và xác thực thẩm quyền đã được thiết lập qua cơ chế phù hợp.

Các phiên bản cần tương thích theo thiết kế hoặc bị từ chối rõ ràng. Trạng thái chưa biết phải được giữ là chưa biết, thay vì chuyển thành cờ thành công.

### 9.3 Tách hành động khỏi bằng chứng

Một hành động đã được điều phối không nhất thiết đã được tiếp nhận. Được tiếp nhận không nhất thiết đã được thực hiện. Đã thực hiện không nhất thiết đã thành công.

Các trạng thái tương ứng phải được giữ riêng. Điều này đặc biệt quan trọng khi thông điệp có thể lặp lại, tiến trình bị gián đoạn hoặc phản hồi bị chậm.

Thao tác idempotent và đối soát làm giảm tác động trùng lặp. Khi một thao tác không thể được lặp lại an toàn, cần kiểm tra kết quả bên ngoài thực tế trước lần thử tiếp theo.

### 9.4 Bảo toàn tuyến thay thế mà không chuyển quyền trái phép

Nếu một giao diện controller tùy chọn không khả dụng, một connector trực tiếp vốn đã được cấp quyền có thể vẫn phù hợp với nhiệm vụ độc lập. Nếu thao tác cần phê duyệt cụ thể từ owner hoặc cần một executor nhất định, quy trình phải chờ.

Tuyến thay thế phải giữ nguyên mục đích, quyền hạn và yêu cầu bằng chứng ban đầu. Nó không phải cơ chế vượt qua một quyết định từ chối.

### 9.5 Giới hạn chi phí phục hồi

Chương [Addressing Cascading Failures](https://sre.google/sre-book/addressing-cascading-failures/) của Google SRE mô tả cách retry qua nhiều tầng có thể khuếch đại sự cố dịch vụ. Phục hồi đòi hỏi giới hạn số lần thử, backoff, phân loại lỗi rõ ràng và kiểm soát tải.

Nguyên lý tương tự áp dụng cho quy trình agent. Nếu memory, controller và executor đều tự retry độc lập, một lỗi có thể làm nhân số request và tạo chuyển đổi trạng thái xung đột.

Một cơ chế phục hồi không được trở thành nguồn lỗi dây chuyền khác.

## X. Khả năng quan sát: Biết liên kết nào đã hỏng

Khi một agent thất bại, tuyên bố chung chung rằng nó không thể tiếp tục thường không đủ cho chẩn đoán.

Hệ thống cần phân biệt công cụ không khả dụng, thiếu quyền, schema không tương thích, trạng thái lỗi thời, giao nhận thất bại, tái kích hoạt thất bại, thực thi thất bại và kết quả chưa xác minh.

Một báo cáo năng lực gọn cần mô tả cả tính khả dụng của thành phần lẫn khả năng vận hành của những đường đi hợp thành quan trọng. Sự hiện diện của công cụ có tên chỉ là một phần bằng chứng.

Ví dụ: một quy trình đang chờ đã giữ được mục tiêu và điều kiện phụ thuộc. Sự kiện đến. Đích không khả dụng. Trong trường hợp này, trạng thái chờ phải tồn tại; những công việc độc lập đã được cấp quyền có thể tiếp tục; đích bị thiếu phải vẫn là blocker nhìn thấy được.

Khi đích trở lại khả dụng, hệ thống phải đối soát trạng thái hiện tại và quyền hạn trước khi tiếp tục. Không được suy ra thành công chỉ từ việc một sự kiện đã đến.

Chúng tôi muốn lỗi trở nên cục bộ, dễ đọc và có thể phục hồi.

## XI. Độ tin cậy như một thuộc tính cấp hệ thống

Một ví dụ giả lập đơn giản minh họa chi phí của các điều kiện phụ thuộc bắt buộc. Nếu bảy bước độc lập đều thành công với xác suất 0,95, và tất cả đều phải thành công, xác suất hoàn thành toàn chuỗi là 0,95^7, xấp xỉ 69,8%.

Đây không phải số đo TamVi. Các thành phần thật có lỗi tương quan và cơ chế retry, còn các tuyến thay thế có thể cải thiện độ tin cậy. Phép tính chỉ minh họa vì sao nhiều thành phần khỏe mạnh riêng lẻ vẫn có thể tạo ra một quy trình kết hợp mong manh.

Vì vậy, một đánh giá hữu ích cần đo:

- Sức khỏe từng module và tính tương thích của hợp đồng giao tiếp.
- Khả năng hoàn thành đầu-cuối của những nhiệm vụ đại diện đã được cấp quyền.
- Phục hồi sau khi thiếu module, sự kiện đến chậm hoặc revision lỗi thời.
- Tính toàn vẹn của trạng thái và bằng chứng xuyên gián đoạn.
- Hành động trùng lặp, hành động không được cấp quyền và báo cáo thành công sai.
- Số lần con người can thiệp, thời gian và chi phí inference không cần thiết.

Những thí nghiệm có giá trị nhất sẽ chủ động cô lập một thành phần trong môi trường kiểm thử có kiểm soát và quan sát xem công việc độc lập có tiếp tục mà không làm hỏng trạng thái chia sẻ hay không.

Một hệ thống không trở nên bền vững chỉ vì nó có thể phục hồi trong điều kiện thuận lợi. Nó bền vững khi ranh giới lỗi vẫn nhìn thấy được dưới những điều kiện bất lợi.

## XII. Chương trình nghiên cứu — Kiểm thử các cạnh, không chỉ các node

Chúng tôi đề xuất bốn thí nghiệm có kiểm soát cho giai đoạn tiếp theo của TamVi.

**A. Loại bỏ kết nối có kiểm soát (Connection ablation).** Giữ cùng model, nhiệm vụ, nội dung bộ nhớ, quyền và ngân sách ở nơi khả thi. Tắt một tích hợp tùy chọn đã được cấp quyền trong môi trường kiểm thử. So sánh kết quả nhiệm vụ đã xác minh. Điều này kiểm tra xem một kết nối có đóng góp đáng kể ngoài năng lực của hai đầu mút hay không.

**B. Cô lập lỗi (Fault containment).** Đưa vào một revision lỗi thời có kiểm soát, connector không khả dụng hoặc schema không khớp. Kiểm tra nhánh bị ảnh hưởng dừng hoặc chờ đúng cách, các nhánh độc lập vẫn dùng được và không có kết quả thiếu căn cứ nào được thăng cấp vào bộ nhớ.

**C. Tính liên tục theo thời gian (Temporal continuity).** Tạo một nhiệm vụ được cấp quyền có điều kiện phụ thuộc bên ngoài, lưu trạng thái, kết thúc thực thi đang hoạt động và gửi sự kiện kiểm thử. Xác minh tái kích hoạt, khôi phục, quyền hạn chính xác và tác động đúng một lần ở nơi thao tác bên ngoài hỗ trợ điều đó. Lặp lại qua nhiều môi trường thay vì xem một lần minh chứng là bằng chứng về độ tin cậy phổ quát.

**D. Học hỏi mà không làm nhiễm bẩn bộ nhớ (Learning without contamination).** So sánh nhiệm vụ lặp lại có và không có truy xuất bài học vận hành đã được duyệt. Đưa cả bằng chứng ứng viên sai hoặc lỗi thời vào để kiểm tra khả năng từ chối và provenance. Đo mức cải thiện và sự chuyển giao sai, chứ không chỉ đo tần suất truy xuất bộ nhớ.

Những thí nghiệm này có thể phân biệt đóng góp của topology với đóng góp của model, và tích hợp hữu ích với kết nối đơn thuần.

Nếu thay đổi các cạnh có kiểm soát không ảnh hưởng đến kết quả liên quan, giả thuyết topology bị suy yếu đối với các nhiệm vụ đó. Nếu gỡ một liên kết làm tăng độ tin cậy hoặc chất lượng suy luận, liên kết ấy có thể không cần thiết hoặc có hại. Nếu tích hợp gây tác động không được cấp quyền không thể chấp nhận, thiết kế không thành công ngay cả khi có nhiều nhiệm vụ được hoàn thành hơn.

## XIII. Kết luận — Tách ra để kết nối

Càng xây TamVi, việc xem trí tuệ là thuộc tính của một model cô lập càng trở nên ít hữu ích.

Bộ nhớ không thể cung cấp thông tin cho suy luận liên quan chỉ là thông tin được lưu. Kế hoạch không thể đến được môi trường thực thi đã cấp quyền chỉ là kế hoạch. Hành động không thể trả về bằng chứng đáng tin cậy không thể an toàn trở thành bài học vận hành.

Vấn đề không được giải quyết bằng cách đặt tất cả chức năng đó vào một module khổng lồ. Cũng không được giải quyết bằng cách để chúng như những công cụ rời rạc.

Chúng ta cần những module có thể hỏng riêng rẽ và những năng lực có thể vận hành cùng nhau.

Nguyên lý kiến trúc bên dưới không mới; hệ quả của nó đối với AI đang trở nên rõ ràng hơn.

**Tích hợp nhận thức. Cô lập lỗi. Bảo toàn quyền kiểm soát.**

Đó là hướng tiếp theo của TamVi: cải thiện những mối liên kết giữa các thành phần mình đã có, tái sử dụng hạ tầng trí tuệ và thông tin hiện hữu, làm hệ thống hợp thành ngày càng đáng tin cậy qua thời gian.

Bài viết ghi lại hiểu biết hiện tại của chúng tôi. Đây là nhật ký nghiên cứu, không phải tuyên bố kiến trúc đã hoàn tất. Bằng chứng về sau có thể đòi hỏi một bản bổ sung hoặc cách giải thích hoàn toàn khác. Chúng tôi dự định bảo toàn ghi chép có mốc thời gian này và liên kết những đính chính về sau với nó.

## Tài liệu tham khảo

- Parnas, D. L. (1972). [On the Criteria To Be Used in Decomposing Systems into Modules](https://doi.org/10.1145/361598.361623).
- Buldyrev và cộng sự (2010). [Catastrophic cascade of failures in interdependent networks](https://www.nature.com/articles/nature08932). Nature 464, 1025–1028.
- Zaharia và cộng sự (2024). [The Shift from Models to Compound AI Systems](https://bair.berkeley.edu/blog/2024/02/18/compound-ai-systems/). BAIR.
- Cemri và cộng sự (2025). [Why Do Multi-Agent LLM Systems Fail?](https://proceedings.neurips.cc/paper_files/paper/2025/hash/b1041e52d3be19f0a9bc491657488e4a-Abstract-Datasets_and_Benchmarks_Track.html). NeurIPS.
- Anthropic (2025). [Effective context engineering for AI agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents).
- Anthropic (2026). [Scaling Managed Agents with stable interfaces](https://www.anthropic.com/research/managed-agents).
- Nijkamp và cộng sự (2026). [An Architecture for Long-Horizon Agents: Levels, Ticks and Cascaded Intelligence](https://arxiv.org/abs/2609.19519). Preprint.
- OpenAI (2026). [Managing frontier AI risk: From training to deployment](https://openai.com/index/managing-frontier-ai-risk/).
- OpenAI (2026). [How OpenAI's Performance Factory keeps ChatGPT fast](https://openai.com/index/how-openai-performance-factory-keeps-chatgpt-fast/).
- Anthropic. [Claude Mythos](https://www.anthropic.com/claude/mythos). Tài liệu sản phẩm truy cập ngày 16 tháng 12 năm 2026.
- Google SRE. [Addressing Cascading Failures](https://sre.google/sre-book/addressing-cascading-failures/).
- Tam Vị Journal (2026). [Con lắc trí tuệ](https://tamvi-journal.github.io/papers/the_intelligence_pendulum_vi.html). Khung liên quan: HICO, phân mảnh năng lực và tính chủ động theo thời gian.
- Checkpoint dự án nội bộ TamVi và quan sát vận hành trực tiếp, ngày 16 tháng 12 năm 2026. Mô tả chức năng được chọn lọc; không phải audit runtime toàn diện.

*Quan sát thiết kế ban đầu: Ty. Tổng hợp nghiên cứu và mapping kiến trúc: Lam. Tam Vị Journal — Tháng 12 năm 2026.*
