<template>
<v-dialog id="bank-dialog" max-width="1400" v-model="dialogIsShow" transition="dialog-top-transition" persistent>
  <v-card>
    <v-card-title class="headline primary-gradient white--text py-2">
      <span>{{ $t("add_inspection_for_business_partner") }}</span>
      <v-spacer></v-spacer>
      <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
    </v-card-title>
    <v-container fluid class="pa-2" v-resize="onResize">
      <v-row dense>
        <v-col md="3">
          <BaseInput :label="$t('business_partner')" v-model="txtPartnerName" readonly>
            <template v-slot:append>
              <BaseButton icon_type="find" onlyIcon @onclick="onShowPartner()" />
              <BaseButton icon_type="clear" onlyIcon @onclick="
                (txtPartnerPK = ''), (txtPartnerName = '')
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
        <v-col md="2">
          <div class="d-flex justify-center">
            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick('search')" />
            <BaseButton icon_type="select" :btn_text="$t('select')" :disabled="isProcessing" @onclick="onClick('select')" />
          </div>
        </v-col>
      </v-row>
      <v-row dense>
        <DataGridView column-resizing-mode="widget" ref="grdS" :header="headerGrdS" select_mode="Multiple" :auto_load="false" :max_height="heightGrdS" sel_procedure="LG_SEL_9620062_POP_1_NOCACHE" :filter_paras="[this.txtItemPK, this.itemInsType01]" />
      </v-row>
      <businessPartnerDialog ref="businessPartnerDialog01" @callBackData="receiveData01"></businessPartnerDialog>
      <freeItemDialog ref="freeItemDialog01" @callBackData="receiveDataFID01"></freeItemDialog>
    </v-container>
  </v-card>
</v-dialog>
</template>

<script>
import moment from "moment";
import freeItemDialog from "@/components/dialog/KpxFreeItemDialog";
import businessPartnerDialog from "@/components/dialog/PartnerDialog";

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

  components: {businessPartnerDialog, freeItemDialog},

  data: () => ({
    headerGrdS:[],
    lstInsType01: [],
    itemInsType01: "",
    txtPartnerName:"",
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
    // this.txtMoney.toLocaleString("en", {   minimumFractionDigits: 0, maximumFractionDigits: 0, })
  },

  watch: {
    dialogIsShow(val){
      if(val){
        this.txtPartnerPK= this.objSend01.TCO_BUSPARTNER_PK
        this.txtPartnerName= this.objSend01.PARTNER_NAME
        this.txtItemPK= this.objSend01.TLG_IT_ITEM_PK
        this.txtItemCode= this.objSend01.ITEM_CODE
        this.txtItemName= this.objSend01.ITEM_NAME
        this.itemInsType01= this.objSend01.INS_TYPE_PK
        this.lstInsType01= this.objSend01.lstInsType01
      }
    }
  },

  mounted() {
    let today = new Date();
    // ngày hiện tại giảm xuống 7 ngày
    this.FROM_DT = this._plusdate(today, "", "d", -7);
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
    receiveDataFID01(data) {
      this.txtItemPK = data[0].TLG_IT_ITEM_PK;
      this.txtItemCode = data[0].ITEM_CODE;
      this.txtItemName = data[0].ITEM_NAME;
    },
    receiveData01(data) {
      this.txtPartnerPK = data.PK;
      this.txtPartnerName = data.PARTNER_NAME;
    },
    onClickCell(cell) {
      this.itemCell = cell.data;
    },
    onDblClickCell(row) {
      let _data = [row.data];
      this.$emit("callBackData", _data);
      this.dialogIsShow = false;
    },
    onSelect() {
      if (this.txtPartnerPK == "") {
        this.showNotification("warning", this.$t("please_choose_business_partner"), "", 3000)
      } else {
        let _data = this.$refs.grdS.getSelectRowsData();
        _data.forEach(ee1 => {
          ee1.TCO_BUSPARTNER_PK = this.txtPartnerPK
          ee1.PARTNER_NAME = this.txtPartnerName
        });
        this.$emit("callBackData", _data);
        this.dialogIsShow = false;
      }
    },
    onClick(action) {
      switch (action) {
        case "search":
          this.$refs.grdS.loadData();
          break;
        case "select":
          this.onSelect()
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
    }, 
    initHeader() {
      this.headerGrdS = [
        { dataField: "INS_MASTER_PK", caption: this.$t("pk"), width: 120, allowEditing: false, visible: false, }, 
        { dataField: "TLG_IT_ITEM_PK", caption: this.$t("tlg_it_item_pk"), width: 120, allowEditing: false, visible: false, }, 
        { dataField: "ITEM_CODE", caption: this.$t("item_code"), width: "auto", allowEditing: false, visible: true, }, 
        { dataField: "INS_TYPE_PK", caption: this.$t("ins_type"), width: "auto", allowEditing: false, visible: true,  }, 
        { dataField: "INS_TYPE_NM", caption: this.$t("ins_type_name"), width: "auto", allowEditing: false, visible: true,  }, 
        { dataField: "TLG_PROPERTY_SPEC_PK_METHOD", caption: this.$t("method"), width: "auto", allowEditing: false, visible: false,  }, 
        { dataField: "SPEC_NM_METHOD", caption: this.$t("method"), width: "auto", allowEditing: false, visible: true,  }, 
        { dataField: "TLG_PROPERTY_SPEC_PK_UOM", caption: this.$t("uom"), width: "auto", allowEditing: false, visible: false, }, 
        { dataField: "SPEC_NM_UOM", caption: this.$t("uom"), width: "auto", allowEditing: false, visible: true, }, 
        { dataField: "TLG_PROPERTY_SPEC_PK_CONTENT", caption: this.$t("content"), width: "auto", allowEditing: false, visible: false, }, 
        { dataField: "SPEC_NM_CONTENT", caption: this.$t("content"), width: "auto", allowEditing: false, visible: true, }, 
      ];
    },
  },
};
</script>

<style>
  </style>
