  <!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
  <v-container fluid v-resize="onResize" class="pa-2">
    <v-row no-gutters class="pl-2">
      <v-col :cols="12 - RightCols">
        <v-card class="pa-2">
          <v-row dense>
            <v-col md="4">
              <BaseSelect :label="$t('company')" v-model="selected_company" :lstData="company_list" item-value="PK"
                item-text="TEXT" />
            </v-col>
            <v-col md="2">
              <BaseDatePicker default :label="$t('date_from')" v-model="dt_from" />
            </v-col>
            <v-col md="2">
              <BaseDatePicker default :label="$t('date_to')" v-model="dt_to" />
            </v-col>
            <v-col md="4" class="d-flex justify-end">
              <BaseButton icon_type="sync" :btn_text="$t('get_data_ap')" :disabled="isProcessing"
                @onclick="getDataAP" />
              <BaseButton icon_type="search" btn_type="icon" :btn_text="$t('search')" :disabled="isProcessing"
                @onclick="onSearch" />
              <v-btn icon tile :color="currentTheme" @click="toggleRight">
                <v-icon v-if="!showRight">mdi-skip-previous</v-icon>
                <v-icon v-if="showRight">mdi-skip-next</v-icon>
              </v-btn>
            </v-col>
          </v-row>
          <v-row>
            <v-col md="4">
              <BaseSelect :label="$t('biz_place')" v-model="lstBizplace" :lstData="bizPlaceList" item-value="PK" item-text="TEXT" />
            </v-col>
            <v-col md="2">
              <BaseSelect :label="$t('form_no')" v-model="selected_form_no" :lstData="form_no_list" item-text="NAME" item-value="CODE" />
            </v-col>
            <v-col md="2">
              <v-text-field clearable dense hide-details :label="$t('serial_no')" v-model="SERIAL_NO"></v-text-field>
            </v-col>
            <v-col md="2">
              <v-text-field clearable dense hide-details :label="$t('invoice_no')" v-model="INVOICE_NO"></v-text-field>
            </v-col>
            <v-col md="2">
              <v-text-field clearable dense hide-details :label="$t('Seller_name')" v-model="seller_name"></v-text-field>
            </v-col>
          </v-row>
          <v-row>
            <v-col>
              <BaseGridView :header="grd_header_m" :setting="true" :multiselect="true" :headertype="1"
                sel_procedure="EI_SEL_6099200_1_NOCACHE" @onSelectionDataChanged="onGridSelectionChanged"
                ref="grdAPInvoiceReview" :height="limitHeight" :autoresize="false" :filter_paras="[
                this.tei_company_pk,
                this.dt_from,
                this.dt_to,
                this.selected_form_no,
                this.SERIAL_NO,
                this.INVOICE_NO,
                this.seller_name,
              ]" @cellDblClick="onDblClickCell" @cellClick="onCellClick"
                upd_procedure="EI_UPD_6090300_EINVOICE_CLOUD" :editable="true" :update_paras="['PK']"
                :menu_cd="'6095300'" :id="'grdAPInvoiceReview'" allow-cookie />
            </v-col>
          </v-row>
        </v-card>
      </v-col>
      <v-col class="pa-1" v-show="showRight" :cols="RightCols">
        <v-card class="pa-1">
          <v-row>
            <v-col md="2" cols="12" class="text-right">
              <div class="d-flex">

              </div>
            </v-col>
            <v-col md="2">
              <v-text-field clearable dense hide-details :label="$t('item_serial_no')"
                v-model="item_serial_no"></v-text-field>
            </v-col>
            <v-col md="2">
              <v-text-field clearable dense hide-details :label="$t('item_invoice_no')"
                v-model="item_invoice_no"></v-text-field>
            </v-col>
            <v-col md="2">
              <v-text-field clearable dense hide-details :label="$t('invoice_date')"
                v-model="item_invoice_date"></v-text-field>
            </v-col>
            <v-col md="2">
              <v-text-field clearable dense hide-details :label="$t('sale_taxcode')"
                v-model="item_sale_taxcode"></v-text-field>
            </v-col>
            <v-col md="2">
              <v-text-field clearable dense hide-details :label="$t('sale_company_name')"
                v-model="item_sale_company_name"></v-text-field>
            </v-col>
          </v-row>
          <v-row>
            <v-col md="2">
              <v-text-field clearable dense hide-details :label="$t('sale_address')"
                v-model="item_sale_address"></v-text-field>
            </v-col>
            <v-col md="2">
              <v-text-field clearable dense hide-details :label="$t('amt_exclude_vat')"
                v-model="item_exclude_vat"></v-text-field>
            </v-col>
            <v-col md="2">
              <v-text-field clearable dense hide-details :label="$t('amt_vat')" v-model="item_amt_vat"></v-text-field>
            </v-col>
            <v-col md="2">
              <v-text-field clearable dense hide-details :label="$t('amt_include_vat')"
                v-model="item_include_vat"></v-text-field>
            </v-col>
            <v-col md="2">
              <v-text-field clearable dense hide-details :label="$t('so_hoa_don')"
                v-model="item_so_hoa_don"></v-text-field>
            </v-col>
            <v-col md="2">
              <v-text-field clearable dense hide-details :label="$t('ngay_lap_hoa_don')"
                v-model="item_nlhd"></v-text-field>
            </v-col>
          </v-row>

          <v-row dense>
            <v-col>
              <BaseGridView ref="gridview" :autoresize="false" :header="grd_header_d" :setting="true"
                :multiselect="true" :headertype="1" :height="limitHeightmin" sel_procedure="EI_SEL_6099200_2"
                :filter_paras="[this.item_pk]" :menu_cd="'6095300'" :id="'gridview'" allow-cookie />
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>
    <view-einvoice-pdf-dialog ref="ViewEInvoicePDFDialog" :src_pdfUrl="pdfUrl"></view-einvoice-pdf-dialog>
  </v-container>
</template>
  
    <!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 
  
<script>
import moment from "moment";
import ViewEInvoicePDFDialog from "@/components/dialog/ViewEInvoicePDFDialog.vue";
export default {
  /*############### DEFAULT #######################*/
  layout: "default",
  middleware: "user",
  /*############### components ####################*/
  components: { "view-einvoice-pdf-dialog": ViewEInvoicePDFDialog },
  /*############### data ##########################*/
  data: () => ({
    grd_header_m: [],
    grd_header_d: [],
    item_pk: 0,
    file: null,
    selected_company: "",
    company_list: [],
    selected_form_no: "",
    form_no_list: [],
    SERIAL_NO: "",
    INVOICE_NO: "",
    selected_status: "",
    status_list: [],
    seller_name: "",
    macqt: "",
    date_from: new Date(),
    date_to: new Date(),
    dt_from: "",
    dt_to: "",
    pdfUrl: "",
    tei_einvoice_cloud_pk: "",
    form_no: "",
    pdfUrlRow: "",
    RightCols: 5,
    selected_rows: [],
    showRight: true,
    isShowReportDialog: false,
    item_serial_no: "",
    item_invoice_no: "",
    item_invoice_date: "",
    item_sale_taxcode: "",
    item_sale_company_name: "",
    item_sale_address: "",
    item_exclude_vat: "",
    item_amt_vat: "",
    item_include_vat: "",
    item_nlhd: "",
    item_so_hoa_don: "",
    bizPlaceList: [],
    tei_company_pk: 0,
    html_handler: null,
    lstBizplace: "",
  }),
  /*############### created #######################*/
  async created() {
    this.grdHeader()
    this.grdHeader_detail()
    this.getListCodes("company");
    this.getListCodes("form_no");
    this.getListCodes("biz_place");
    this.getListCodes("tei_company_pk");

  },
  /*############### watch ######################*/
  watch: {
    selected_company(val) {
      this.getListCodes("form_no");
      this.getListCodes("biz_place");
      this.getListCodes("tei_company_pk");
    },
  },
  /*############### computed ######################*/
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.515; //1366x768
      } else {
        return this.windowHeight * 0.64; //1920x1080
      }
    },
    limitHeightmin() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.62; //1366x768
      } else {
        return this.windowHeight * 0.7; //1920x1080
      }
    },
    gridHeight() {
      return this.formContainerHeight - 250;
    },
    masterContainerHeight() {
      return this.formContainerHeight - 250;
    },

  },
  /*############### mounted #######################*/
  mounted() {
    //this.$refs.grdAPInvoiceReview.loadData();
  },

  /*############### methods #######################*/
  methods: {
    getDataAP() {
      jQuery.support.cors = true;
      $.ajax({
        type: "POST",
        url: "http://genuclouding.com/wseinvoice/BSService.asmx/Get_Data_AP_Einvoice",
        data: {
          p_tei_company_pk: this.tei_company_pk,
          p_dt_from: this.dt_from,
          p_dt_to: this.dt_to
        },
        dataType: "text",
        crossDomain: true,
        success: this.OnSuccessCall,
        error: this.OnErrorCall,
      });
    },
    async OnSuccessCall(response) {
      let xmlDoc = $.parseXML(response);
      //console.log(xmlDoc);
      let xml = $(xmlDoc);
      let obj = $.parseJSON(xml.text().replace(/[\r\n]+/gm, " "));
      // console.log(obj);

      let res = await this.$axios.$post("/einvoice/getdatainvoice", {
        responseType: "json",
        para: obj,
      });
      if (res) {
        console.log(res);
        this.showNotification("success", res.message, "");
      }
      // console.log("res",res);

    },


    OnErrorCall(response) {
      let xmlDoc = $.parseXML(response);
      let xml = $(xmlDoc);
      alert(xml.text());
      let obj = $.parseJSON(xml.text());
      this.txtTei_Einvoice_M_PK = obj.result;
      this.txtInvoice_No = obj.Invoice_no;
      if (obj.Count_EInvoice == "") {
        this.txtInvoice_No_Count = this.$refs.gridMaster.getSelectedRows().length;
      } else {
        this.txtInvoice_No_Count = obj.Count_EInvoice;
      }
      this.txtTac_Crca_PK = obj.TAC_CRAC_PK;
      this.insertInvoiceNoEI();
    },

    onDblClickCell(cell) {
      this.item_serial_no = cell.data.SERIAL_NO;
      this.item_invoice_no = cell.data.INVOICE_NO;
      this.item_invoice_date = cell.data.SERIAL_NO;
      this.item_sale_taxcode = cell.data.SALE_TAXCODE;
      this.item_sale_company_name = cell.data.SALE_COMPANY_NAME;
      this.item_sale_address = cell.data.SALE_ADDRESS;
      this.item_exclude_vat = cell.data.AMT_EXCLUDE_VAT;
      this.item_amt_vat = cell.data.AMT_VAT;
      this.item_include_vat = cell.data.AMT_INCLUDE_VAT;
      this.item_nlhd = cell.data.NLHDCLQUAN;
      this.item_so_hoa_don = cell.data.SHDCLQUAN;
      this.item_pk = cell.data.PK;
      setTimeout(() => {
        this.$refs.gridview.loadData();     
            }, 10);
      
      // console.log(cell);
    },

    toggleRight() {
      this.showRight = this.showRight ? false : true;
      this.RightCols = !this.showRight ? 0 : 5;
      this.btnIconType = !this.showRight ? "skip_next" : "skip_prev";
    },

    async onGridSelectionChanged(data) {
      // console.log(data)
      this.selected_rows = data;
    },


    async onCellClick({ column, data, rowIndex, rowType }) {
      //  console.log(column);
      // console.log(data);
      if (data.PDF_URL == null || data.PDF_URL == "") {
        this.tei_einvoice_cloud_pk = data.PK;
      } else {
        this.pdfUrlRow = data.PDF_URL;
      }
    },

    async onSearch() {
      this.$refs.grdAPInvoiceReview.loadData();
    },

    async getListCodes(pos) {
      switch (pos) {
        case "company":
          const result = await this._getCompanyByUser(this.user.PK);
          if (result) {
            this.company_list = result;
          }
          break;
        case "form_no":
          const dso_form_no_list = await this._getCommonCode("ACEIS010");
          if (dso_form_no_list != null) {
            this.form_no_list = dso_form_no_list
            this.selected_form_no = dso_form_no_list[0].CODE;
          }
          break;
        case "biz_place":
          const dso_bizplace_list = {
            type: "list",
            selpro: "SYS_SEL_BIZ_PLACE_V2",
            para: [this.selected_company, this.user.PK],
          };
          this.bizPlaceList = await this._dsoCall(
            dso_bizplace_list,
            "select",
            false
          );
          break;
        case "tei_company_pk":
          const dso_tei_company_list = {
            type: "list",
            selpro: "SYS_SEL_TEI_COMPANY",
            para: [this.selected_company, this.user.PK],
          };
          let companyList = await this._dsoCall(
            dso_tei_company_list,
            "select",
            false
          );
          this.tei_company_pk = companyList[0].TEI_COMPANY_PK;
          break;
      }
    },

    changedFromDate(obj) {
      let date_from = moment(obj.value).format("YYYYMMDD");
      this.dt_from = date_from;
    },

    changedToDate(obj) {
      let date_to = moment(obj.value).format("YYYYMMDD");
      this.dt_to = date_to;
    },


    grdHeader() {
      this.grd_header_m = [
        { field: "INDEX", width: 80, title: ("stt"), alignment: "right", type: "number", },
        { field: "SO_NUMBER", width: 80, title: ("so_number"), alignment: "right", type: "number", },
        { field: "SERIAL_NO", width: 100, title: ("serial_no"), alignment: "left", type: "text", },
        { field: "INVOICE_NO", width: 100, title: ("invoice_no"), alignment: "left", type: "number", },
        { field: "INVOICE_DATE", width: 100, title: ("invoice_date"), alignment: "left", type: "text", },
        { field: "SALE_TAXCODE", width: 100, title: ("sale_taxcode"), alignment: "left", type: "text", },
        { field: "SALE_COMPANY_NAME", width: 300, title: ("sale_company_name"), alignment: "left", type: "text", },
        { field: "SALE_ADDRESS", width: 300, title: ("sale_address"), alignment: "left", type: "text", },
        { field: "AMT_EXCLUDE_VAT", width: 100, title: ("amt_exclude_vat"), alignment: "right", type: "number", },
        { field: "AMT_VAT", width: 100, title: ("amt_vat"), alignment: "right", type: "number", },
        { field: "ITEM11", width: 100, title: ("Chiết khấu thương mai"), alignment: "right", type: "number", },
        { field: "ITEM12", width: 100, title: ("Tổng phí"), alignment: "right", type: "number", },
        { field: "AMT_INCLUDE_VAT", width: 100, title: ("amt_include_vat"), alignment: "right", type: "number", },
        { field: "CURRENCY", width: 100, title: ("currency"), alignment: "left", type: "text", },
        { field: "ITEM15", width: 100, title: ("Trạng thái hóa đơn"), alignment: "left", type: "text", },
        { field: "ITEM16", width: 100, title: ("Kết qủa kiểm tra"), alignment: "left", type: "text", },
        { field: "item17", width: 100, title: ("Hóa đơn liên quan"), alignment: "left", type: "text", },
        { field: "EX_RATE", width: 100, title: ("Tỷ giá"), alignment: "right", type: "number", },
        { field: "ITEM19", width: 100, title: ("Tổng tiền qui đổi"), alignment: "left", type: "text", },
        { field: "ITEM20", width: 100, title: ("Website"), alignment: "left", type: "text", },
        { field: "MCCQT", width: 300, title: ("mccqt"), alignment: "left", type: "text", },
        { field: "ITEM22", width: 100, title: ("Mã tra cứu"), alignment: "left", type: "text", },
        { field: "TCHDON", width: 100, title: ("tchdon"), alignment: "right", type: "number", group1: ("Reference"), },
        { field: "LHDCLQUAN", width: 100, title: ("lhdclquan"), alignment: "right", type: "number", group1: ("Reference"), },
        { field: "KHMSHDCLQUAN", width: 100, title: ("Ký hiệu mẫu hóa đơn"), alignment: "right", type: "number", group1: ("Reference"), },
        { field: "KHHDCLQUAN", width: 100, title: ("Ký hiệu hóa đơn"), alignment: "right", type: "number", group1: ("Reference"), },
        { field: "SHDCLQUAN", width: 100, title: ("Số hóa đơn"), alignment: "left", type: "text", group1: ("Reference"), },
        { field: "NLHDCLQUAN", width: 100, title: ("Ngày lập hóa đơn"), alignment: "left", type: "text", group1: ("Reference"), },
        { field: "GCHU", width: 100, title: ("Lý do"), alignment: "left", type: "text", group1: ("Reference"), },
        { field: "FILE_INTEGRITY", width: 100, title: ("Cấu trúc file nguyên vẹn"), alignment: "center", type: "text", },
        { field: "SIGNINGTIME_NBAN", width: 300, title: ("signingtime_nban"), alignment: "left", type: "text", },
        { field: "SIGNINGTIME_CQT", width: 300, title: ("signingtime_cqt"), alignment: "left", type: "text", },
        { field: "CUSTOMFIELD1", width: 300, title: ("customfield1"), alignment: "left", type: "text", },
        { field: "CUSTOMFIELD2", width: 300, title: ("customfield2"), alignment: "left", type: "text", },
        { field: "CUSTOMFIELD3", width: 100, title: ("customfield3"), alignment: "left", type: "text", },
        { field: "CUSTOMFIELD4", width: 100, title: ("customfield4"), alignment: "left", type: "text", },
        { field: "CUSTOMFIELD5", width: 100, title: ("customfield5"), alignment: "left", type: "text", },
        { field: "CUSTOMFIELD6", width: 300, title: ("customfield6"), alignment: "left", type: "text", },
        { field: "CUSTOMFIELD7", width: 300, title: ("customfield7"), alignment: "left", type: "text", },
        { field: "CUSTOMFIELD8", width: 100, title: ("customfield8"), alignment: "left", type: "text", },
        { field: "CUSTOMFIELD9", width: 100, title: ("customfield9"), alignment: "left", type: "text", },
        { field: "CUSTOMFIELD10", width: 100, title: ("customfield10"), alignment: "left", type: "text", },
      ];
    },

    grdHeader_detail() {
      this.grd_header_d = [
        { field: "STT", width: 20, title: ("no"), alignment: "center", type: "number", },
        { field: "TCHAT", width: 50, title: ("tchat"), alignment: "center", type: "number", },
        { field: "MHHDVU", width: 100, title: ("mhhdvu"), alignment: "left", type: "text", },
        { field: "THHDVU", width: 250, title: ("thhdvu"), alignment: "left", type: "text", },
        { field: "DVTINH", width: 100, title: ("dvtinh"), alignment: "left", type: "text", },
        { field: "SLUONG", width: 90, title: ("so_luong"), alignment: "center", type: "number", },
        { field: "DGIA", width: 100, title: ("dgia"), alignment: "right", type: "number", },
        { field: "TLCKHAU", width: 80, title: ("tlckhau"), alignment: "center", type: "number", },
        { field: "TSUAT", width: 80, title: ("tsuat"), alignment: "center", type: "number", },
        { field: "STCKHAU", width: 80, title: ("stckhau"), alignment: "center", type: "number", },
        { field: "THTIEN", width: 80, title: ("ThTien"), alignment: "center", type: "number", },
      ];
    },
  },
};
  /*==================================================================== END export default  ========================================================================================*/
</script>
    <!-- ================================================================= END SCRIPT  ============================================================================================== -->
  