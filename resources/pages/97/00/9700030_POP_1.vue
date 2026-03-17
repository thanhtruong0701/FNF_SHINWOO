<template>
<v-dialog id="bank-dialog" max-width="1400" v-model="dialogIsShow">
  <v-card>
    <v-card-title class="headline primary-gradient white--text py-2">
      <span>{{ $t("get_item") }}</span>
      <v-spacer></v-spacer>
      <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
    </v-card-title>
    <v-container fluid class="pa-2" v-resize="onResize">
      <v-row dense>
        <v-col md="2">
          <BaseSelect item-value="CODEKEY" item-text="CODEDESC" :label="$t('item_group')" :lstData="lstItemGroup" v-model="itemItemGroup" :text_all="$t('all')" disableSearch />
        </v-col>
        <v-col md="2">
          <BaseInput :label="$t('item_name')" v-model="txtItemName" @keyPressEnter="onClick('search')" />
        </v-col>
        <v-col md="2">
          <BaseInput :label="$t('lot_no')" v-model="txtLotNo" @keyPressEnter="onClick('search')" />
        </v-col>
        <v-col md="1">
          <BaseSelect item-value="CODE" item-text="NAME" :label="$t('condition')" :lstData="lstType01" v-model="itemType01" disableSearch />
        </v-col>
        <v-col md="2">
          <BaseDatePicker :label="$t('expired_date')" v-model="txtExpiredDate" today />
        </v-col>
         <v-col md="2" offset-md="1">
          <div class="d-flex justify-center">
            <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick('search')" />
            <BaseButton icon_type="select" :btn_text="$t('make_request')" :disabled="isProcessing" @onclick="onClick('make_request')" />
          </div>
        </v-col>
      </v-row>
      <v-row dense>
        <BaseGridView column-resizing-mode="widget" ref="grdS" :setting="true" :multiselect="true" :height="heightGrdS" :header="headerGrdS" sel_procedure="LG_SEL_9700030_POP_1_NOCACHE" :filter_paras="filterParaGrdS" :selectionmode="'checkbox'" :autocheckbox='false' />
      </v-row>
    </v-container>
  </v-card>
</v-dialog>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",
  props: {
    callBackData: {
      type: Array,
      default: () => {
        return []
      },
    },
  },

  components: {},

  data: () => ({
    dialogIsShow: false,
    itemItemGroup: '',
    lstItemGroup: [],
    txtItemName: '',
    txtLotNo: '',
    lstType01: [{
        CODE: 1,
        NAME: '<',
      },
      {
        CODE: 2,
        NAME: '>',
      },
      {
        CODE: 3,
        NAME: '=',
      },
      {
        CODE: 4,
        NAME: '<=',
      },
      {
        CODE: 5,
        NAME: '>=',
      },
    ],
    itemType01: 2,
    txtExpiredDate: '',
    headerGrdView: [],
    txtAccountCode: "",
    txtAccountName: "",
    txtUpperAccountCode: "",
    txtYear: "",
    itemCell: {},
  }),

  async created() {
    this.getDataList()
    this.initHeader();
  },

  watch: {
  },

  mounted() {},

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGrdS() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.38;
      } else {
        return this.windowHeight * 0.75;
      }
    },
    filterParaGrdS() {
      return [this.itemItemGroup, this.txtItemName, this.txtLotNo, this.itemType01, this.txtExpiredDate]
      // return [this.itemItemGroup, this.txtItemName, this.txtLotNo, 1, this.txtExpiredDate]
    }
  },

  methods: {
    onClick(action) {
      switch (action) {
        case "search":
          this.$refs.grdS.Clear()
          setTimeout(() => {
            this.$refs.grdS.loadData()
          }, 10);
          break;
        case "make_request":
          let _data = this.$refs.grdS.getSelectedRows()
          if (_data.length == 0) {
            this.showNotification("warning", this.$t("please_select_item"), "", 3000)
          } else {
            this.$emit("callBackData", _data)
            this.$refs.grdS.Clear()
            this.dialogIsShow = false
          }
          break;
      }
    },
    async getDataList() {
      this.lstItemGroup = await this._getItemGroup(this.user.TCO_COMPANY_PK);
    },
    initHeader() {
      this.headerGrdS = [{
          dataField: "TLG_IT_ITEM_PK",
          caption: this.$t("item_pk"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "ITEM_CODE",
          caption: this.$t("item_code"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "ITEM_NAME",
          caption: this.$t("item_name"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "WH_NAME",
          caption: this.$t("warehouse"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "LOT_NO",
          caption: this.$t("lot_no"),
          width: 120,
          allowEditing: false,
          hidden: false,
        },
        {
          dataField: "INSP_QTY",
          caption: this.$t("insp_qty"),
          width: 120,
          allowEditing: false,
          hidden: true,
          dataType: "number",
          formatFloat: 0,
        },
        {
          dataField: "UOM",
          caption: this.$t("uom"),
          width: 120,
          allowEditing: false,
          hidden: true,
        },
        {
          dataField: "EXPIRE_DATE",
          caption: this.$t("expire_date"),
          width: 120,
          allowEditing: false,
          hidden: false,
          dataType: "date",
        },
        {
          dataField: "INCOMING_DATE",
          caption: this.$t("incoming_date"),
          width: 120,
          allowEditing: false,
          hidden: false,
          dataType: "date",
        },
      ];
      //  {
      //     dataField: "SEQ",
      //     caption: this.$t("seq"),
      //     dataType: "date",
      //     width: 120,
      //     allowEditing: false,
      //     hidden: true,
      //     lookup: {
      //       dataSource: this.lstST,
      //       displayExpr: "NAME",
      //       valueExpr: "CODE",
      //     },
      //     formatFloat: 2,
      //     dataType: "number",
      //   },
    },
  },
};
</script>

<style>
</style>
