<template>
<v-dialog id="bank-dialog" max-width="1400" v-model="dialogIsShow" transition="dialog-top-transition" persistent>
  <v-card>
    <v-card-title class="headline primary-gradient white--text py-2">
      <span>{{ $t("copy_business_partner_inspection") }}</span>
      <v-spacer></v-spacer>
      <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
    </v-card-title>
    <v-container fluid class="pa-2" v-resize="onResize">
      <v-card class="mt-2 mb-2 pt-1 pb-1">
        <v-row dense>
          <v-col md="1">
            <p class="pl-8 pt-1 font-weight-bold">From</p>
          </v-col>
          <v-col md="3">
            <BaseInput :label="$t('business_partner')" v-model="txtPartnerName01" readonly>
              <template v-slot:append>
                <BaseButton icon_type="find" onlyIcon @onclick="onShowPartner()" />
                <BaseButton icon_type="clear" onlyIcon @onclick="
                  (txtPartnerPK = ''), (txtPartnerName01 = '')
                " />
              </template>
            </BaseInput>
          </v-col>
          <v-col md="3">
            <BaseInput :label="$t('item')" v-model="txtItemName" readonly>
              <template v-slot:append>
                <BaseButton icon_type="find" onlyIcon @onclick="onShowItem()" />
                <BaseButton icon_type="clear" onlyIcon @onclick="
                  (txtItemPK = ''), (txtItemName = ''), (txtItemCode = '')
                " />
              </template>
            </BaseInput>
          </v-col>
          <v-col md="2">
            <BaseSelect item-value="PK" item-text="TYPE_NM" :label="$t('inspection_type')" :lstData="lstInsType01" v-model="itemInsType01" :text_all="$t('all')" />
          </v-col>
        </v-row>
      </v-card>
      <v-card class="mt-2 mb-2 pt-1 pb-1">
        <v-row dense>
          <v-col md="2">
            <p class="pl-3 pt-1 font-weight-bold">To Business Partner</p>
          </v-col>
          <v-col md="2">
            <BaseSelect item-value="PK" item-text="TEXT" :label="$t('company')" :lstData="companyList" v-model="selectedCompany" disableSearch disabled />
          </v-col>
          <v-col md="2">
            <BaseInput :label="$t('partner_id')" v-model="txtPartnerId" @keyPressEnter="onClick('search')" />
          </v-col>
          <v-col md="2">
            <BaseInput :label="$t('partner_name')" v-model="txtPartnerName02" @keyPressEnter="onClick('search')" />
          </v-col>
          <v-col md="2">
            <BaseInput :label="$t('tax_code')" v-model="txtTaxCode" @keyPressEnter="onClick('search')" />
          </v-col>
          <v-col md="2">
            <div class="d-flex justify-center">
              <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick('search')" />
              <BaseButton icon_type="copy" :btn_text="$t('copy')" :disabled="isProcessing" @onclick="onClick('copy')" />
            </div>
          </v-col>
        </v-row>
      </v-card>
      <v-row dense>
        <DataGridView column-resizing-mode="widget" ref="grdS" :header="headerGrdS" select_mode="Multiple" :auto_load="false" :max_height="heightGrdS" sel_procedure="LG_SEL_9620062_POP_2_NOCACHE" :filter_paras="[this.selectedCompany, this.txtPartnerId, this.txtPartnerName02, this.txtTaxCode]" />
      </v-row>

      <!-- dialog -->
      <businessPartnerDialog ref="businessPartnerDialog01" @callBackData="receiveData01"></businessPartnerDialog>
      <freeItemDialog ref="freeItemDialog01" @callBackData="receiveDataFID01"></freeItemDialog>
      <confirmDialog ref="refConfirm" @onConfirm="onAgreeCopy"></confirmDialog>
    </v-container>
  </v-card>
</v-dialog>
</template>

<script>
import moment from "moment";
import freeItemDialog from "@/components/dialog/KpxFreeItemDialog";
import businessPartnerDialog from "@/components/dialog/PartnerDialog";
import confirmDialog from "@/components/dialog/ConfirmDialog";

export default {
  layout: "default",
  middleware: "user",
  props: {
    objSend01: {
      type: Object,
      default: () => {
        return {}
      },
    },
  },

  components: {businessPartnerDialog, freeItemDialog, confirmDialog},

  data: () => ({
    txtTaxCode:"",
    txtPartnerName02:"",
    txtPartnerId:"",
    selectedCompany:"",
    companyList:[],
    headerGrdS:[],
    lstInsType01: [],
    itemInsType01: "",
    txtPartnerName01:"",
    txtPartnerPK:"",
    txtItemPK:"",
    txtItemName:"",
    txtItemCode:"",
    currentDate: moment(new Date()).format("YYYYMMDD"),
    headerGrdD: [],
    dialogIsShow: false,
    itemCell: {},
  }),

  async created() {
    await this.getDataList();
    this.initHeader();
  },

  watch: {
    dialogIsShow(val){
      if(val){
        this.txtPartnerPK= this.objSend01.TCO_BUSPARTNER_PK
        this.txtPartnerName01= this.objSend01.PARTNER_NAME
        this.txtItemPK= this.objSend01.TLG_IT_ITEM_PK
        this.txtItemCode= this.objSend01.ITEM_CODE
        this.txtItemName= this.objSend01.ITEM_NAME
        this.itemInsType01= this.objSend01.INS_TYPE_PK
        this.lstInsType01= this.objSend01.lstInsType01
      }
    }
  },

  mounted() {
  },

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGrdS() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.38;
      } else {
        return this.windowHeight * 0.79;
      }
    },
  },

  methods: {
    async getCompanyList() {
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: [this.user.PK],
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.companyList = result;
      } else {
        this.companyList = [];
      }
      this.selectedCompany = this.user.TCO_COMPANY_PK
    },
    async onAgreeCopy() {
      let arrBusinessPartner = this.$refs.grdS.getSelectRowsData()
      let arr01 = ""
      if (arrBusinessPartner.length > 0) {
        arrBusinessPartner.forEach(ee1 => {
          arr01 += ee1.TCO_BUSPARTNER_PK + ","
        });
        arr01 = arr01.slice(0, arr01.length - 1)
      }
      const dso = {
        type: 'process',
        updpro: 'LG_PRO_9620062_POP_2',
        para: [this.txtPartnerPK, this.txtItemPK, this.itemInsType01, arr01],
      }
      const result = await this._dsoCall(dso, 'process', false)
      if (result[0].RTN == "COMPLETED") {
        this.showNotification("success", this.$t("copy_inspection_completed"), "", 3000)
        this.dialogIsShow = false
      }
    },
    receiveDataFID01(data) {
      this.txtItemPK = data[0].TLG_IT_ITEM_PK;
      this.txtItemCode = data[0].ITEM_CODE;
      this.txtItemName = data[0].ITEM_NAME;
    },
    receiveData01(data) {
      this.txtPartnerPK = data.PK;
      this.txtPartnerName01 = data.PARTNER_NAME;
    },
    onClickCell(cell) {
      this.itemCell = cell.data;
    },
    onDblClickCell(row) {
      let _data = [row.data];
      this.$emit("callBackData", _data);
      this.dialogIsShow = false;
    },
    onCopy() {
      let chk01 = this.$refs.grdS.getSelectRowsData()
      if (this.txtPartnerPK == "" || chk01.length == 0) {
        this.showNotification("warning", this.$t("please_choose_business_partner"), this.$t("please_choose_business_partner_from_or_business_partner_from"), 5000)
      } else {
        this.$refs.refConfirm.showConfirm(this.$t("will_you_really_do_copy?"));
      }
    },
    onClick(action) {
      switch (action) {
        case "search":
          this.$refs.grdS.loadData();
          break;
        case "copy":
          this.onCopy()
          break;
      }
    },
    onShowPartner() {
      this.$refs.businessPartnerDialog01.dialogIsShow = true;
    },
    onShowItem() {
      this.$refs.freeItemDialog01.dialogIsShow = true;
    },
    async getDataList() {
      this.getCompanyList()
    }, 
    initHeader() {
      this.headerGrdS = [
        { dataField: "PARTNER_ID", caption: this.$t("partner_id"), width: "auto", allowEditing: false, visible: true, }, 
        { dataField: "PARTNER_NAME", caption: this.$t("partner_name"), width: "auto", allowEditing: false, visible: true,  }, 
        { dataField: "TAX_CODE", caption: this.$t("tax_code"), width: "auto", allowEditing: false, visible: true,  }, 
        { dataField: "ADDR1", caption: this.$t("address"), width: "auto", allowEditing: false, visible: true,  }, 
        { dataField: "TCO_BUSPARTNER_PK", caption: this.$t("TCO_BUSPARTNER_PK"), width: 120, allowEditing: false, visible: false, }, 
      ];
    },
  },
};
</script>

<style>
  </style>
