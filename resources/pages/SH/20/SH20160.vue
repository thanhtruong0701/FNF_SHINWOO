<template>
  <base-wrapper>
    <v-container fluid v-resize="onResize">
      <v-row dense align="center" justify="space-between">
        <v-col lg="3" cols="12">
          <GwAutocomplete return-object item-text="COUNTRY_NM" item-value="PK" :items="nationList" :label="$t('nation_of_end_customer')" v-model="nationOfEndCustomer" />
        </v-col>
        <v-col lg="3" cols="12">
          <BaseInput :label="$t('end_customer')" v-model="endCustomerDisplay" @dblClick="$refs.partnerDialog.dialogIsShow = true" />
        </v-col>
        <v-col lg="3" cols="12">
          <BaseSelect :label="$t('size')" :lstData="sizeList" v-model="selectedSize" item-value="CODE" item-text="NAME" :text_all="$t('all')" />
        </v-col>
        <v-col lg="3" cols="12">
          <div class="d-flex align-center justify-space-between">
            <BaseSelect :label="$t('print_type')" :lstData="printTypeList" v-model="selectedPrintType" item-value="CODE" item-text="NAME" :text_all="$t('all')" />
            <div class="mx-2"></div>
            <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" @onclick="search" />
            <BaseButton btn_type="icon" icon_type="print" :btn_text="$t('print')" @onclick="print" />
          </div>
        </v-col>
        <v-col lg="2" cols="12">
          <div class="d-flex align-center justify-space-between">
            <BaseDatePicker default :label="$t('release_date_from')" v-model="releaseDateFrom" />
            <div class="mx-2"></div>
            <BaseDatePicker default :label="$t('release_date_to')" v-model="releaseDateTo" />
          </div>
        </v-col>
        <v-col lg="2" cols="12">
          <BaseSelect :label="$t('plant')" :lstData="plantList" v-model="selectedPlant" item-value="PK" item-text="LOC_NM" />
        </v-col>
        <v-col lg="2" cols="12">
          <BaseInput :label="$t('po_no')" v-model="poNo" />
        </v-col>
        <v-col lg="2" cols="12">
          <BaseInput :label="$t('item_code')" v-model="itemCode" />
        </v-col>
        <v-col lg="2" cols="12">
          <BaseInput :label="$t('c_color')" v-model="cColor" />
        </v-col>
        <v-col lg="2" cols="12">
          <BaseInput :label="$t('b_color')" v-model="bColor" />
        </v-col>
        <v-col cols="12">
          <DataGridView 
            select_mode="Single" 
            ref="dataGrid" 
            :max_height="limitHeight" 
            sel_procedure="SP_SEL_SH20160" 
            :filter_paras="[releaseDateFrom, releaseDateTo, nationOfEndCustomer ? nationOfEndCustomer.PK === '' ? '' : nationOfEndCustomer.COUNTRY_NM : '', endCustomerPK, selectedSize, selectedPrintType, poNo, itemCode, cColor, bColor, selectedPlant]" 
            :header="headers"
          />
        </v-col>
      </v-row>
    </v-container>
    <partner-dialog ref="partnerDialog" @callBackData="handleReturnedPartner" />
    <GwLoading :visible="showLoading" />
  </base-wrapper>
</template>

<script>
export default {
  layout: "default",
  middleaware: "user",

  components: {
    PartnerDialog: () => import("@/components/dialog/PartnerDialog"),
    GwLoading: () => import("@/components/control/GwLoading")
  },

  data:()=>({
    nationOfEndCustomer: "",
    nationList: [],
    endCustomerPK: "",
    endCustomerDisplay: "",
    selectedSize: "",
    sizeList: [],
    selectedPrintType: "",
    printTypeList: [],
    releaseDateFrom: "",
    releaseDateTo: "",
    selectedPlant: "",
    plantList: [],
    poNo: "",
    itemCode: "",
    cColor: "",
    bColor: "",
    showLoading: false,
  }),

  async created() {
    await this.getData()
  },

  computed: {
    user() { return this.$store.getters["auth/user"] },
    headers() {
      return [
        { 
          dataField: 'BILL_TO_PK', 
          caption: this.$t('nation_of_end_customer'), 
          allowEditing: false 
        },
        { 
          dataField: 'BILL_TO_NAME', 
          caption: this.$t('end_customer'), 
          allowEditing: false 
        },
        { 
          dataField: 'ITEM_CODE', 
          caption: this.$t('item_code'), 
          allowEditing: false 
        },
        { 
          dataField: 'PRODUCT_NAME', 
          caption: this.$t('product_name'), 
          allowEditing: false 
        },
        { 
          dataField: 'GALETIN_TYPE', 
          caption: this.$t('gelatin_type'), 
          allowEditing: false 
        },
        { 
          dataField: 'SIZE_NM', 
          caption: this.$t('size'), 
          allowEditing: false 
        },
        { 
          dataField: 'CAP_COLOR_CODE', 
          caption: this.$t('cap_color'), 
          allowEditing: false 
        },
        { 
          dataField: 'BODY_COLOR_CODE', 
          caption: this.$t('body_color'), 
          allowEditing: false 
        },
        { 
          dataField: 'CAP_COLOR_NM', 
          caption: this.$t('color_name_cap'), 
          allowEditing: false 
        },
        { 
          dataField: 'BODY_COLOR_NM', 
          caption: this.$t('color_name_body'), 
          allowEditing: false 
        },
        { 
          dataField: 'CAP_PRINT_TYPE', 
          caption: this.$t('cap_print_type'), 
          allowEditing: false 
        },
        { 
          dataField: 'BODY_PRINT_TYPE', 
          caption: this.$t('body_print_type'), 
          allowEditing: false 
        },
        { 
          dataField: 'CAP_CHAR', 
          caption: this.$t('printing_cap'), 
          allowEditing: false 
        },
        { 
          dataField: 'BODY_CHAR', 
          caption: this.$t('printing_body'), 
          allowEditing: false 
        },
        { 
          dataField: 'CAP_PRINT_COL_DESC', 
          caption: this.$t('ink_cap'), 
          allowEditing: false 
        },
        { 
          dataField: 'BODY_PRINT_COL_DESC', 
          caption: this.$t('ink_body'), 
          allowEditing: false 
        },
        { 
          dataField: 'QTY', 
          caption: this.$t('qty'), 
          allowEditing: false,
          dataType: "number",
          summaryType: 'sum'
        },
        { 
          dataField: 'DELI_QTY', 
          caption: this.$t('deli_qty'), 
          allowEditing: false,
          dataType: "number",
          summaryType: 'sum'
        },
        { 
          dataField: 'RELEASE_DATE', 
          caption: this.$t('release_date'), 
          allowEditing: false,
          dataType: "date"
        },
        { 
          dataField: 'INFORMATION', 
          caption: this.$t('information'), 
          allowEditing: false 
        }
      ]
    },
    limitHeight() {
      return Math.floor((this.formContainerHeight*80)/100)
    },
  },

  methods: {
    handleReturnedPartner(data) {
      this.endCustomerPK = data.PK;
      this.endCustomerDisplay = `${data.PARTNER_ID} - ${data.PARTNER_NAME}`;
    },

    async getData() {
      const dsoNation = { type: "list", selpro: "SP_SEL_NATION_LIST", para: [''] };
      const resultNation = await this._dsoCall(dsoNation, "select", false);
      this.nationList = resultNation ? [...resultNation] : [];

      const commcodes = await this._getCommonCode2(['LGMF0020', 'LGMF0070'], this.user.TCO_COMPANY_PK)
      this.sizeList = commcodes[0] ? [...commcodes[0]] : [];
      this.printTypeList = commcodes[1] ? [...commcodes[1]] : [];

      this.plantList = await this._getDataList("SP_SEL_SH20160_PLANT_LST")
    },

    search() {
      this.$refs.dataGrid.loadData();
    },

    async print() {
      try {
        this.showLoading = true;
        let p_param = [
          this.releaseDateFrom,
          this.releaseDateTo,
          this.nationOfEndCustomer ? this.nationOfEndCustomer.PK === '' ? '' : this.nationOfEndCustomer.COUNTRY_NM : '',
          this.endCustomerPK,
          this.selectedSize,
          this.selectedPrintType,
          this.poNo,
          this.itemCode,
          this.cColor,
          this.bColor
        ];
        let report_name_ext = "pdf";
        let report_path = "report/SH/20/rpt_SH20160.xlsx"; 
        let report_name = "rpt_SH20160." + report_name_ext; 
        let excel = [{
          sheet: 1,               
          insertRange: [
            { range: "A2:O3", proc: "SP_RPT_SH20160_0_NOCACHE", params: [...p_param] },
          ],
          insertRows: [
            {                      
              startRow: 6, 
              proc: "SP_RPT_SH20160_1_NOCACHE", 
              params: [...p_param], 
              stringColumns: [ "NATION", "PARTNER_NAME" ],
              subStyle: { 
                font: { 
                  bold: true 
                } 
              } 
            }
          ],
        }];

        const res = await this.$axios.$get('/dso/makereport', { 
          responseType: "blob", 
          params: { 
            template: report_path, 
            excel: JSON.stringify(excel), 
            convert: report_name_ext  
          } 
        });
        if(res) {
          this._ExcelSaveAs(res, report_name);         
        } else {
          this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000 );
        }
      } catch (error) {
        this.showLoading = false;
      } finally {
        this.showLoading = false;
      }
    }
  }
}
</script>