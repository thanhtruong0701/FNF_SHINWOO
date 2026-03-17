<template>
<div>
  <v-dialog id="deli_plan" max-width="1300" v-model="dialogIsShow">
    <v-card>
      <v-card-title class="headline primary-gradient white--text py-1 px-1">
        <span>{{ $t("bom_mapping_stock_in_lot_no") }}</span>
        <v-spacer></v-spacer>
        <BaseButton :icon_color="'white'" btn_type="icon" icon_type="close_dialog" mdi-icon="mdi-close-thick" :btn_text="$t('close')" @onclick="dialogIsShow = false" />
      </v-card-title>
      <v-card-text>
        <v-row no-gutters class="pa-2">
          <v-col md="3">
            <BaseInput :label="$t('WH')" v-model="objSend.WH_NAME" readonly />
          </v-col>
          <v-spacer></v-spacer>
          <div class="d-flex">
            <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onClick('SEARCH_LOT')" :disabled="isProcessing" />
            <BaseButton icon_type="select" :btn_text="$t('select')" @onclick="onClick('SELECT_LOT')" :disabled="isProcessing" />
          </div>
        </v-row>
        <v-row no-gutters>
          <v-col cols="12">
            <DataGridView ref="grdDetail" :editable="false" :filterRow="true" :max_height="400" :header="grdStockInBomLot" sel_procedure="LG_SEL_5010022_POPUP_1_BOM_LOT" :filter_paras="[objSend.OUT_ITEM_PK,objSend.WH_PK]" select_mode="Multiple"/>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>
  </v-dialog>

</div>
</template>

<script>
// MultipleHideBox select_mode="Multiple"
export default {
  name: 'free-item-dialog',
  components: {},
  props: {
    // callBackData: {
    //   type: Array,
    //   default: () => {
    //     return []
    //   },
    // },
    objSend: {
      type: Object,
      default: () => {
        return {}
      },
    },
  },
  data: () => ({
    txtBomItemPk: null,
    dialogIsShow: false,
  }),
  watch: {
    dialogIsShow(val) {
      if (val) {
        setTimeout(() => {
          this.$refs.grdDetail.Clear();
          this.$refs.grdDetail.loadData();
        }, 10);
      } else {

      }
    },
  },
  mounted() {

  },
  computed: {
    user() {
      return this.$store.getters["auth/user"]
    },
    limitHeightGrd1() {
      return 180
    },
    limitHeightGrd2() {
      return 230
    },
    cwCommonParam() {
      return {
        ...this.$store.getters["auth/cwCommonParam"]
      }
    },
    grdStockInBomLot() {
      let _grdStockInBomLot = [{
          dataField: 'SEQ',
          caption: this.$t('seq'),
          editable: false
        },
        {
          dataField: 'REF_NO',
          caption: this.$t('ref_no'),
          editable: true
        },
        {
          dataField: 'IN_ITEM_CODE',
          caption: this.$t('in_item_code'),
          editable: false
        },
        {
          dataField: 'IN_ITEM_NAME',
          caption: this.$t('in_item_name'),
          editable: false
        },
        {
          dataField: 'ITEM_BC',
          caption: this.$t('item_bc'),
          editable: false,
          formatFloat: 0
        },
        {
          dataField: 'REQ_QTY',
          caption: this.$t('req_qty'),
          allowEditing: true,
          formatFloat: 2,
        },
        {
          dataField: 'REQ_UOM',
          caption: this.$t('uom'),
          allowEditing: true,
        },
        {
          dataField: 'IN_QTY',
          caption: this.$t('in_qty'),
          allowEditing: true,
        },
        {
          dataField: 'IN_UOM',
          caption: this.$t('uom'),
          editable: false
        },
        {
          dataField: 'REF_QTY',
          caption: this.$t('ref_qty'),
          allowEditing: true,
          formatFloat: 0,
        },
        {
          dataField: 'REF_UOM',
          caption: this.$t('ref_uom'),
          editable: false,
        },
        {
          dataField: 'LOT_NO',
          caption: this.$t('lot_no'),
          allowEditing: true
        },
        {
          dataField: 'PO_NO',
          caption: this.$t('po_no'),
          editable: false
        },
        {
          dataField: 'LOC_NAME',
          caption: this.$t('loc_name'),
          editable: false
        }
      ];
      return _grdStockInBomLot;
    }
  },
  created() {},
  methods: {
    onClick(obj) {
      switch (obj) {
        case 'SEARCH_LOT':
          this.$refs.grdDetail.loadData();
          break;
        case 'SELECT_LOT':
          // this.callBackData(this.$refs.grdDetail.getSelectRows());
          this.callBackData(this.$refs.grdDetail.getSelectRowsData());
          break;
      }
    },
    callBackData(_data) {
      this.$emit("callBackData", _data);
      this.dialogIsShow = false;
    },

  }
}
</script>
