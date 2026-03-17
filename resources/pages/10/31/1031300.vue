<template>
    <v-container fluid class="px-0 py-0" v-resize="onResize">
        <v-row no-gutters>
            <v-col col="12" lg="3" class="px-1 py-1">
                <BaseSelect :outlined="true" item-value="PK" item-text="TEXT" :label="$t('company')" :lstData="companyList" v-model="selectedCompany"></BaseSelect>
            </v-col>
            <v-col col="12" lg="2" class="px-1 py-1">
                <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('invoice_status')" :lstData="invoiceStatusList" v-model="selectedInvoiceStatus"></BaseSelect>
            </v-col>
            <v-col col="12" lg="2" class="px-1 py-1">
                <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('invoice_type')" :lstData="invoiceTypeList" v-model="selectedInvoiceType"></BaseSelect>
            </v-col>
            <v-col col="12" lg="2" class="px-1 py-1">
                <!-- <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('document_type')" :lstData="documentTypeList" v-model="selectedDocumentType"></BaseSelect> -->
                <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('document_print_type')" :lstData="documentPrintTypeList" v-model="selectedDocumentPrintType"></BaseSelect>
            </v-col>
            
            <v-col col="12" lg="3" class="px-2 py-1">
                <v-row no-gutters>
                    <v-col col="12" lg="12" class="px-5 py">
                        <v-row >
                            <BaseButton icon_type="search" btn_type="icon" :btn_text="$t('search')" @onclick="onSearch" />
                            <BaseButton icon_type="save" btn_type="icon" :btn_text="$t('save')" @onclick="onSave" />
                            <BaseButton icon_type="delete" btn_type="icon" :btn_text="$t('delete')" @onclick="onDelete" />
                            <BaseButton btn_type="default"  icon_type="preview" :btn_text="$t('view_letter')"          @onclick="onPreviewLetter" v-bind:disabled.sync="isProcessing"/>
                            <BaseButton btn_type="default"  mdi-icon="mdi-file-sign" :btn_text="$t('view_certificate')"          @onclick="onPreviewCertificate" v-bind:disabled.sync="isProcessing"/>
                            <!-- <BaseButton icon_type="confirm" disable medium btn_type="default" :btn_text="$t('confirm')" @onclick="onConfirm" /> -->
                            <v-spacer></v-spacer>
                        </v-row>
                    </v-col>
                </v-row>
            </v-col>
         </v-row>
        <v-row no-gutters>
            <v-col col="12" lg="3" class="px-1 py-1">
                <BaseInput :outlined="true" :label="$t('employee_info')" v-model="searchText" @keyPressEnter="onSearch" />
            </v-col>
            <v-col col="12" lg="2" class="px-1 py-1">
                <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('send_mail_yn')" :lstData="sendMailYNList" v-model="selectedSendMailYN" ></BaseSelect>
            </v-col>
            <v-col col="12" lg="2" class="px-1 py-1">
                <BaseDatePicker outlined null :label="$t('invoice_from_dt')" v-model="selectedInvoiceFromDt" />
            </v-col>
            <v-col col="12" lg="2" class="px-1 py-1">
                <BaseDatePicker outlined null :label="$t('invoice_to_dt')" v-model="selectedInvoiceToDt" />
            </v-col>
            <v-col col="12" lg="3" class="px-1 py-1">
                <v-row no-gutters>
                    <v-col col="12" lg="12" class="px-5 py">
                        <v-row >
                            <BaseButton btn_type="default" medium icon_type="attachment"  :btn_text="$t('upload')" @onclick="onUpload" v-bind:disabled.sync="isProcessing"/>
                            <!-- <BaseButton icon_type="get" medium disable btn_type="default" :btn_text="$t('check_code_cqt')" @onclick="onCheckCode" />
                            <BaseButton icon_type="attachment" medium disable btn_type="default" :btn_text="$t('upload')" @onclick="onUpload" /> -->
                            <v-spacer></v-spacer>
                            <BaseButton btn_type="default" mdi-icon="mdi-file-xml-box" :btn_text="$t('letter_xml')"      @onclick="onDownloadXMLLetter" v-bind:disabled.sync="isProcessing" />
                            <BaseButton btn_type="default" mdi-icon="mdi-file-xml-box" :btn_text="$t('certificate_xml')"      @onclick="onDownloadXMLCertificate" v-bind:disabled.sync="isProcessing" />
                        </v-row>
                    </v-col>
                </v-row>
            </v-col>
     
        </v-row>
        <BaseGridView :headertype="1" ref="idGrid" :height="limitHeight" :header="headerGrid" :editable="true"/>
        <ImportCertificateDialog ref="importDialog" :selectedCompany="selectedCompany" ></ImportCertificateDialog>

        <img id="imageSign" :src="require('@/assets/images/einvoices_logo/signCertificate.png')" v-show="false">
        <img id="imageUnsign" :src="require('@/assets/images/einvoices_logo/cancelCertificate.png')" v-show="false">
        <GwLoading :visible="showLoading" />
        <ViewPDFDialog :urlPDF="urlPDF" ref="viewPdf" sFile :sFileNm="sFileNm"></ViewPDFDialog>
    </v-container>
</template>

<script>
import ImportCertificateDialog from '@/components/part/10/31/1031300_import_certificate.vue';
import ViewPDFDialog from '@/components/dialog/ViewPDFDialog.vue';

    export default {
        layout: 'default',
        middleware: 'user',

        components: {
            ImportCertificateDialog,
            ViewPDFDialog
        },

        data : () => ({
            showLoading:false,
            urlPDF:null,
            sFileNm:'invoice.pdf',
            selectedCompany: "",
            selectedInvoiceStatus: "",
            selectedInvoiceType: "",
            selectedDocumentType: "",
            selectedDocumentPrintType: "",
            selectedSendMailYN: "",
            selectedInvoiceFromDt:null,
            selectedInvoiceToDt: null,
            searchText:null,

            headerGrid: [],

            companyList: [],
            invoiceStatusList: [],
            invoiceTypeList: [],
            documentTypeList: [],
            documentPrintTypeList: [],
            sendMailYNList: [],
            lstIncomeType:[],
            lstCitizenPlace: [],
            lstResidentYN: [],

            dsoGrid: {
                type: 'grid',
                selpro: "HR_SEL_1031300_LIST",
                updpro: "HR_UPD_1031300_LIST",
                elname: [
                    "_rowstatus", "PK", "RESIDENT_YN", "TEL", "PERSON_ID", "ISSUE_DT", "PLACE_PER", "PRESENT_ADD", "EMAIL", "EMAIL_CC"
                    , "TYPE_INCOME", "INSURANCE_PREMIUM", "DEDUCTION", "PIT_DEDUCTION", "TIME_PAYMENT", "YEAR", "TOTAL_TAXABLE_INCOME", "TOTAL_ACCESSABLE_INCOME"
                    , "FINAL_PIT", "IMPORT_DATA_YN"
                ]
            },

            dsoGetPreviewTemplate:{
                type: 'process',
                updpro: 'hr_pro_1031200_get_template_d',
            },
        }),
                    
        watch: {
            selectedCompany(value) {
                if (value) {
                    this.createHeader();
                }
            }
        },

        computed: {
            user: function () {
                return this.$store.getters["auth/user"];
            },

            limitHeight() {return this.windowHeight - 200}
        },

        async created() {
            this.selectedCompany = this.user.TCO_COMPANY_PK;
            this.prepareCommonData();
        },

        methods: {
            
            async prepareCommonData() {
                this.companyList = await this._getCompanyByUser(this.user.PK);
                let parentCodes = ["HR0313", "HR0312", "HR0309", "HR0315", "HR0014", 'HR0310'];
                let listCommonCode = await this._getCommonCode2(parentCodes, this.selectedCompany);

                this.invoiceStatusList = listCommonCode[0];
                this.invoiceTypeList = listCommonCode[1];
                this.documentTypeList = listCommonCode[2];
                this.documentPrintTypeList = listCommonCode[5];
                
                

                this.invoiceStatusList.unshift({CODE: 'ALL', NAME: this.$t('select_all')});
                this.invoiceTypeList.unshift({CODE: 'ALL', NAME: this.$t('select_all')});
                this.documentTypeList.unshift({CODE: 'ALL', NAME: this.$t('select_all')});
                this.documentPrintTypeList.unshift({CODE: 'ALL', NAME: this.$t('select_all')});
                this.sendMailYNList = [
                    {CODE: 'ALL', NAME: this.$t('select_all')},
                    {CODE: 'Y', NAME: this.$t('yes')},
                    {CODE: 'N', NAME: this.$t('no')}
                ];

                this.lstIncomeType = listCommonCode[3];
                this.lstCitizenPlace = listCommonCode[4];
                this.lstResidentYN = [
                    {CODE: 'Y', NAME: this.$t('yes')},
                    {CODE: 'N', NAME: this.$t('no')}
                ]

                this.createHeader();
            },
            
            createHeader() {
                this.headerGrid = [
                    {title: ("_"), field: "PK", type: "", width: 140, hidden: true, editable: false},
                    {title: ("check"), field: "CHECK_YN", type: "checkbox", fixed: true, hidden: true, width: 50, editable: true},
                    {title: ("serial_no"), field: "SERIAL_NO", type: "", fixed: true, cellClassName: this.cellClassName, width: 100, editable: false},
                    {title: ("invoice_date"), field: "INVOICE_DT", type: "date", fixed: true, cellClassName: this.cellClassName, width: 100, editable: false},
                    {title: ("invoice_no"), field: "INVOICE_NO", type: "", fixed: true, cellClassName: this.cellClassName, width: 90, editable: false},
                    {title: ("emp_id"), field: "EMP_ID", type: "", cellClassName: this.cellClassName, fixed: true, width: 90, editable: false},
                    {title: ("full_name"), field: "FULL_NAME", type: "", fixed: true, cellClassName: this.cellClassName, width: 140, editable: false},
                    {title: ("pit_no"), field: "PIT_NO", type: "", cellClassName: this.cellClassName, width: 140, editable: false},
                    {title: ("nation"), field: "NATION", type: "", cellClassName: this.cellClassName, width: 140, editable: false},
                    {title: ("resident_yn"), field: "RESIDENT_YN", type: "list", datasource: {KEY: 'CODE', VALUE: 'NAME', data: this.lstResidentYN}, cellClassName: this.cellClassName, width: 140, editable: true},
                    {title: ("telephone"), field: "TEL", type: "", cellClassName: this.cellClassName, width: 140, editable: true},
                    {title: ("person_id"), field: "PERSON_ID", type: "", cellClassName: this.cellClassName, width: 140, editable: true},
                    {title: ("issue_date"), field: "ISSUE_DT", type: "date", cellClassName: this.cellClassName, width: 140, editable: true},
                    {title: ("place_per"), field: "PLACE_PER", type: "list", datasource: {KEY: 'CODE', VALUE: 'NAME', data: this.lstCitizenPlace}, cellClassName: this.cellClassName, width: 140, editable: true},
                    {title: ("present_address"), field: "PRESENT_ADD", cellClassName: this.cellClassName, type: "", width: 140, editable: true},
                    {title: ("email"), field: "EMAIL", type: "", cellClassName: this.cellClassName, width: 140, editable: true},
                    {title: ("email_cc"), field: "EMAIL_CC", type: "", cellClassName: this.cellClassName, width: 140, editable: true},
                    {title: ("type_income"), field: "TYPE_INCOME", type: "list", datasource: {KEY: 'CODE', VALUE: 'NAME', data: this.lstIncomeType}, cellClassName: this.cellClassName, width: 140, editable: true},
                    {title: ("insurance_premium"), field: "INSURANCE_PREMIUM", type: "number", cellClassName: this.cellClassName, format: "###,###,###.#", width: 140, editable: true},
                    {title: ("deduction"), field: "DEDUCTION", type: "number", cellClassName: this.cellClassName, format: "###,###,###.#", width: 140, editable: true},
                    {title: ("pit_deduction"), field: "PIT_DEDUCTION", type: "number", cellClassName: this.cellClassName, format: "###,###,###.#", width: 140, editable: true},
                    {title: ("time_payment"), field: "TIME_PAYMENT", type: "", cellClassName: this.cellClassName, width: 140, editable: true},
                    {title: ("year"), field: "YEAR", type: "", cellClassName: this.cellClassName, width: 140, editable: true},
                    {title: ("total_taxable_income"), field: "TOTAL_TAXABLE_INCOME", type: "number", cellClassName: this.cellClassName, format: "###,###,###.#", width: 140, editable: true},
                    {title: ("total_accessable_income"), field: "TOTAL_ACCESSABLE_INCOME", type: "number", cellClassName: this.cellClassName, format: "###,###,###.#", width: 140, editable: true},
                    {title: ("final_pit"), field: "FINAL_PIT", type: "number", cellClassName: this.cellClassName, format: "###,###,###.#", width: 140, editable: true},
                    {title: ("issued_date"), field: "ISSUED_DT", type: "date", cellClassName: this.cellClassName, width: 140, editable: false},
                    {title: ("invoice_type"), field: "INVOICE_TYPE", type: "", cellClassName: this.cellClassName, width: 140, editable: false},
                    {title: ("document_type"), field: "DOCUMENT_TYPE", type: "", cellClassName: this.cellClassName, width: 140, editable: false, visible:false},
                    {title: ("DOCUMENT_PRINT_TYPE"), field: "DOCUMENT_PRINT_TYPE", type: "", cellClassName: this.cellClassName, width: 140, editable: false},
                    {title: ("contract_no"), field: "CONTRACT_NO", type: "", cellClassName: this.cellClassName, width: 140, editable: false},
                    {title: ("status"), field: "STATUS", type: "list", datasource: {KEY: 'CODE', VALUE: 'NAME', data: this.invoiceStatusList}, cellClassName: this.cellClassName, width: 140, editable: false},
                    {title: ("send_mail_yn"), field: "SEND_MAIL_YN", type: "", cellClassName: this.cellClassName, width: 140, editable: false},
                    {title: ("sign_by"), field: "SIGN_BY", type: "", cellClassName: this.cellClassName, width: 140, editable: false},
                    {title: ("sign_date"), field: "SIGN_DT", type: "date", cellClassName: this.cellClassName, width: 140, editable: false},
                    {title: ("trade_code"), field: "TRADE_CODE", type: "", cellClassName: this.cellClassName, width: 140, editable: false},
                    {title: ("cqt_code"), field: "CQT_CODE", type: "", cellClassName: this.cellClassName, width: 140, editable: false},
                    {title: ("cqt_error_code"), field: "CQT_ERROR_CODE", type: "", cellClassName: this.cellClassName, width: 140, editable: false},
                    {title: ("cqt_notification"), field: "CQT_NOTIFICATION", type: "", cellClassName: this.cellClassName, width: 140, editable: false},
                    {title: ("import_data_yn"), field: "IMPORT_DATA_YN", type: "", cellClassName: this.cellClassName, width: 140, editable: false},

                    { title: ("_"), field: "INVOICE_DT_STR", editable: false, type: "" , visible: false},
                    { title: ("_"), field: "LETTER_TEMPLATE_DETAIL_PK", editable: false, type: "" , visible: true},
                    
                ];
            },

            getParameter() {
                let para = [this.selectedCompany, this.selectedDocumentPrintType, this.selectedInvoiceStatus, this.selectedInvoiceType,
                    this.selectedSendMailYN, this.selectedInvoiceFromDt, this.selectedInvoiceToDt, this.searchText];
                    
                return para;
            },

            async onSearch() {
                this.dsoGrid.para = this.getParameter();
                this.$refs.idGrid.onSearch(this.dsoGrid);
            },

            async onSave() {
                this.dsoGrid.para = this.getParameter();
                this.$refs.idGrid.onSave(this.dsoGrid);
            },

            cellClassName (row, columnfield, value, rowdata) {
                if (rowdata.STATUS == "50") {
                    return "cell1031500Signed";
                }

                if (rowdata.STATUS == "40") {
                    return "cell1031500UnSigned";
                }
                
                if (columnfield == "RESIDENT_YN" || columnfield == "TEL" || columnfield == "PERSON_ID" || columnfield == "ISSUE_DT" 
                    || columnfield == "PLACE_PER" || columnfield == "PRESENT_ADD" || columnfield == "EMAIL" || columnfield == "EMAIL_CC") {
                    return "cell1031300get";
                } 
                if (columnfield == "TYPE_INCOME" || columnfield == "INSURANCE_PREMIUM" || columnfield == "DEDUCTION" || columnfield == "PIT_DEDUCTION" || columnfield == "TIME_PAYMENT" 
                    || columnfield == "YEAR" || columnfield == "TOTAL_TAXABLE_INCOME" || columnfield == "TOTAL_ACCESSABLE_INCOME" || columnfield == "FINAL_PIT") {
                    return "cell1031300imp";
                }
                
                
                return this.cellClassStatus(rowdata);
            },

            onUpload(){
                this.$refs.importDialog.dialogIsShow = true;
            },

            async onDelete() {
                // let datas = this.$refs.idGrid.getData();
                // let data_err = datas?.filter(q => q["CHECK_YN"] == true && q["STATUS"] != "00");
                // //console.log("Delete row 1", data_err?.length);
                // if (data_err?.length > 0) {
                //     this.showNotification("warning", this.$t('please_only_select_rows_have_status_save.'));
                //     return;
                // }

                // datas = datas?.filter(q => q["CHECK_YN"] == true && q["STATUS"] == "00");    //status = "SAVE"

                // if (datas?.length == 0) {
                //     this.showNotification("warning", this.$t('please_select_row_to_delete.'));
                //     return;
                // }
                //console.log("Delete row", datas);
                this.dsoGrid.para = this.getParameter();
                this.$refs.idGrid.onDelete(this.dsoGrid);
            },

            async onPreviewLetter() {
                let data = this.$refs.idGrid.onSelectedData();
                data = data ? ( Array.isArray(data) ? data[0] : data  ) : null;
                if(data == null) return;

                if(data && data.LETTER_TEMPLATE_DETAIL_PK) {
                    this.sFileNm = `${data.EMP_ID}_${data.YEAR}_letter.pdf`;
                    this.dsoGetPreviewTemplate.para = [data.LETTER_TEMPLATE_DETAIL_PK];
                    const result = await this._dsoCall(this.dsoGetPreviewTemplate, 'process', false);

                    try {
                        this.onPreviewFillData(result[0], '02', data);
                    } catch (e) {
                        console.log(e.message)
                    }
                } else {
                    this.showNotification("warning", this.$t("template_not_found"), '');
                }
            },

            async onPreviewCertificate() {
                let data = this.$refs.idGrid.onSelectedData();
                data = data ? ( Array.isArray(data) ? data[0] : data  ) : null;
                if(data == null) return;



                if(data && data.THR_PIT_TEMPLATE_DETAIL_PK) {
                    this.sFileNm = `${data.EMP_ID}_${data.YEAR}_certificate.pdf`;
                    this.dsoGetPreviewTemplate.para = [data.THR_PIT_TEMPLATE_DETAIL_PK];
                    const result = await this._dsoCall(this.dsoGetPreviewTemplate, 'process', false);

                    try {
                        this.onPreviewFillData(result[0], '01', data);
                    } catch (e) {
                        console.log(e.message)
                    }
                } else {
                    this.showNotification("warning", this.$t("template_not_found"), '');
                }
            },



            async onPreviewFillData(template, documentType, data){
                this.showLoading = true;
                this.isProcessing = true;
                try {

                    let p_param = [data.PK, documentType];
                    let report_path = template.FILE_PATH_TEMPLATE;
                    let report_name = documentType == "01" ? "certificate.pdf" : "letter.pdf";

                    let dso = {type: 'grid', selpro: 'hr_pro_1031200_preview_sign', para:  [...p_param] };
                    let datas = await this._dsoCall(dso, 'select', false);
                    datas = datas[0];

                    if(datas.PDF_PATH) {
                        let _file = await this.$axios.$get( "/dso/getpublicfile",  { responseType: "blob", params: {path: datas.PDF_PATH } } );
                        this.urlPDF = await this.blobToArray(_file);
                        this.$refs.viewPdf.dialogIsShow = true;
                    } else {

                        let exceljs =  require("@/plugins/exceljs.js");
                        if(!!exceljs) {
                            exceljs = exceljs.default;
                        }
                        await exceljs.createWorkbook(this, report_path);

                        let worksheet = exceljs.worksheet();

                        exceljs.insertRange(this, template.TEMPLATE_RANGE, datas);

                        if (datas.SIGN_YN == "Y") {
                            let signIcon = this.getBase64Image( document.getElementById("imageSign") );
                            let signImageId = exceljs.insertImageBase64(this, signIcon);

                            try {
                                let signPos = template.TEMPLATE_SIGN_POS.split(";");
                                let _tl = signPos[0].split('-');
                                let _br = signPos[1].split('-');

                                let _t = Number(_tl[0]);
                                let _l = Number(_tl[1]);
                                let _b = Number(_br[0]);
                                let _r = Number(_br[1]);

                                worksheet.addImage(signImageId, {
                                tl: { col: _t, row: _l },
                                br: { col: _b, row: _r }
                                });
                            } catch (e) {
                                console.log(e.message)
                            }
                        
                        }

                        if (datas.UNSIGN_YN == "Y") {
                            let unSignIcon = this.getBase64Image( document.getElementById("imageUnsign") );
                            let unSignImageId = exceljs.insertImageBase64(this, unSignIcon);

                            try {
                                let signPos = template.TEMPLATE_CANCEL_POS.split(";");
                                let _tl = signPos[0].split('-');
                                let _br = signPos[1].split('-');

                                let _t = Number(_tl[0]);
                                let _l = Number(_tl[1]);
                                let _b = Number(_br[0]);
                                let _r = Number(_br[1]);

                                worksheet.addImage(unSignImageId, {
                                tl: { col: _t, row: _l },
                                br: { col: _b, row: _r }
                                });
                            } catch (e) {
                                console.log(e.message)
                            }
                        }

                        //exceljs.dowloadWorkbook(this, report_name + ".xlsx");
                        let pdf = await exceljs.convertToPdfAndDownload(this, report_name);
                        this.urlPDF = pdf.data;
                        this.$refs.viewPdf.dialogIsShow = true;
                    }
                } catch(e) { 
                    console.log(e.message)
                } finally {
                    this.isProcessing = false;
                    this.showLoading = false;
                }

            },

            getBase64Image(img) {
                var canvas = document.createElement("canvas");
                canvas.width = img.width;
                canvas.height = img.height;
                var ctx = canvas.getContext("2d");
                ctx.drawImage(img, 0, 0);
                var dataURL = canvas.toDataURL("image/png");
                return dataURL;//.replace(/^data:image\/?[A-z]*;base64,/);
            },




            onDownloadXMLCertificate(){
                let data = this.$refs.idGrid.onSelectedData();
                data = data ? ( Array.isArray(data) ? data[0] : data  ) : null;

                if(data == null) return;

                if(data.CERT_XML == null ) {
                    this.showNotification("warning", this.$t("warning"), this.$t("xml_does_not_generated"));
                    return;
                }
                
                this.onDownloadXML(data, data.CERT_XML, '01');
            },

            onDownloadXMLLetter(){
                let data = this.$refs.idGrid.onSelectedData();
                data = data ? ( Array.isArray(data) ? data[0] : data  ) : null;

                if(data == null) return;

                if(data.LETTER_XML == null ) {
                    this.showNotification("warning", this.$t("warning"), this.$t("xml_does_not_generated"));
                    return;
                }

                this.onDownloadXML(data, data.LETTER_XML, '02');
            },

            onDownloadXML(data, xml, documentType){
                let _downloadXML = (xml, fileName) => {
                    var element = document.createElement('a');
                    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(xml));
                    element.setAttribute('download', fileName);
                    element.style.display = 'none';
                    document.body.appendChild(element);
                    element.click();
                    document.body.removeChild(element);
                };

                

                let _xml =  this._formatStringToXML(xml);

                let fileName = `${documentType == "01" ? "certificate" : "letter"}_${data.EMP_ID}_${data.INVOICE_DT_STR}${data.INVOICE_NO? "_"+ data.INVOICE_NO : ""}.xml`;

                _downloadXML(_xml, fileName);
            },

        }

    }
</script>
<style>
    .cell1031300get {
        background-color: rgb(243, 242, 170) !important;
    }
    .cell1031300imp {
        background-color: rgb(240, 192, 133) !important;
    }

    .cell1031500Signed{
        background-color: #b0f7c8;
    }
    .cell1031500UnSigned{
        background-color: #989bac;
    }
</style>

