
<template>
  <v-container fluid class="pa-2" v-resize="onResize">
    <v-row dense>
      <v-col md="2">
        <BaseSelect
          :label="$t('company')"
          v-model="itemCompany"
          :lstData="lstCompany"
          item-text="NAME"
          item-value="PK"
        />
      </v-col>
      <v-col md="2">
        <BaseSelect
          :label="$t('storage')"
          v-model="itemStorage"
          :lstData="lstStorage"
          item-text="STRG_NAME"
          item-value="PK"
          :text_all="$t('all')"
        />
      </v-col>
      <v-col md="2">
        <BaseDatePicker v-model="closeDate" :label="$t('close_date')" />
      </v-col>
    </v-row>
    <v-row dense>
      <v-col md="4" class="pr-2">
        <v-row>
          <v-col md="8">
            <BaseSelect
              :label="$t('w_h')"
              v-model="itemWH"
              :lstData="lstWH"
              item-text="WH_NAME"
              item-value="PK"
              :text_all="$t('all')"
            />
          </v-col>

          <v-col md="4" class="d-flex align-center">
            <div class="d-flex justify-center">
              <BaseButton
                icon_type="search"
                :btn_text="$t('search')"
                :disabled="isProcessing"
                @onclick="onClick('search')"
              />
            </div>
          </v-col>
        </v-row>

        <v-row dense>
          <v-col md="2" class="d-flex justify-center align-center">
            <!-- <BaseCheckbox
              :label="$t('check')"
              true-value="Y"
              false-value="N"
              v-model="chkbox"
            /> -->
          </v-col>
          <v-col md="2" class="d-flex justify-center">
            <BaseButton
              icon_type="add"
              :btn_text="$t('loading')"
              :disabled="isProcessing"
              @onclick="onClick('loading')"
            />
          </v-col>
          <v-col md="2" class="d-flex justify-center">
            <BaseButton
              icon_type="remove"
              :btn_text="$t('release')"
              :disabled="isProcessing"
              @onclick="onClick('release')"
            />
          </v-col>
        </v-row>

        <v-row dense>
          <BaseGridView
            ref="grdViewSearch"
            :setting="true"
            :multiselect="true"
            :height="limitHeightGrdSearch"
            :header="headerGrdSearch"
            :selectionmode="'checkbox'"
            :autocheckbox="false"
            sel_procedure="LG_SEL_5070010_1_NOCACHE"
            :filter_paras="[
              this.itemStorage,
              this.itemWH,
              this.user.PK,
              this.itemCompany,
            ]"
            @cellClickData="onClickCellGrdSearch"
          >
          </BaseGridView>
        </v-row>
      </v-col>
      <v-col md="8">
        <v-row dense class="pa-2 justify-center">
          <!-- WH_NAME -->
          <b class="abc"> &nbsp; {{ this.txtWHName }} &nbsp;</b>
        </v-row>
        <v-row dense>
          <v-col md="7"></v-col>
          <v-col md="3">
            <BaseInput
              :label="$t('item')"
              v-model="txtItem"
              @keyPressEnter="onClick('searchD')"
            />
          </v-col>
          <v-col md="2" class="d-flex justify-center align-center">
            <div class="d-flex justify-center">
              <BaseButton
                icon_type="search"
                :btn_text="$t('search')"
                :disabled="isProcessing"
                @onclick="onClick('searchD')"
              />
            </div>
          </v-col>
        </v-row>
        <v-row dense>
          <BaseGridView
            ref="grdViewDetail"
            :setting="true"
            :multiselect="true"
            :height="limitHeightGrdDetail"
            :header="headerGrdDetail"
            sel_procedure="LG_SEL_5070010_2_NOCACHE"
            :filter_paras="[this.txtCloseMasterKey, this.txtItem]"
          >
          </BaseGridView>
        </v-row>
      </v-col>
    </v-row>
    <ConfirmDialog
      ref="confirmDialog"
      @onConfirm="onClick('btnYesLoading')"
    ></ConfirmDialog>
    <ConfirmDialog
      ref="confirmDialog2"
      @onConfirm="onClick('btnYesRelease')"
    ></ConfirmDialog>
  </v-container>
</template>
<style scoped>
.abc {
  background-color: #ffffff;
}
</style>
<script>
import ConfirmDialog from "@/components/dialog/ConfirmDialog";

export default {
  layout: "default",
  middleware: "user",
  props: ["paras"],

  components: { ConfirmDialog },

  data: () => ({
    itemCompany: "",
    lstCompany: [],
    itemStorage: "",
    lstStorage: [],
    closeDate: "20220101",
    itemWH: "",
    lstWH: "",
    chkbox: "N",
    headerGrdSearch: [],
    txtWHName: "",
    txtCloseMasterKey: "",
    txtStockDate: "",
    txtPK: "",
  }),

  async created() {
    this.getDataList();
    this.initHeaderGrd();
    this.txtUserPK = this.$store.getters["auth/user"];
  },

  mounted() {},

  watch: {
    async itemCompany(val) {
      this.lstStorage = await this._dsoCall(
        {
          type: "list",
          selpro: "LG_SEL_5070010_STORAGE",
          para: [this.itemCompany],
        },
        "select",
        false
      );
    },
    async itemStorage(val) {
      this.lstWH = await this._dsoCall(
        {
          type: "list",
          selpro: "LG_SEL_5070010_WH",
          para: [this.itemStorage, this.user.PK, this.itemCompany],
        },
        "select",
        false
      );
    },
  },

  computed: {
    limitHeightGrdSearch() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.56;
      } else {
        return this.windowHeight * 0.776;
      }
    },
    limitHeightGrdDetail() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.56;
      } else {
        return this.windowHeight * 0.788;
      }
    },
    user() {
      return this.$store.getters["auth/user"];
    },
  },

  methods: {
    onClickCellGrdSearch(item) {
      if (this.txtPK != item.PK) {
        this.txtPK = item.PK;
        this.txtStockDate = item.STOCK_DT
          ? item.STOCK_DT.replace(/-/g, "")
          : this.closeDate;
        this.txtCloseMasterKey = item.CLOSING_PK;
        this.txtWHName = item.WH_NAME;
        this.closeDate = item.STOCK_DT
          ? item.STOCK_DT.replace(/-/g, "")
          : this.closeDate;
        this.$refs.grdViewDetail.loadData();
      }
    },

    onClick(action) {
      switch (action) {
        case "search":
          this.$refs.grdViewDetail.Clear();
          this.$refs.grdViewSearch.Clear();
          this.$refs.grdViewSearch.loadData();
          break;
        case "btnYesRelease":
          const list2 = this.$refs.grdViewSearch.getSelectedRows(); // property get sel row
          // const list2 = this.$refs.grdViewSearch.onSelectedData(); // property get sel row
          if (list2.length > 0) {
            list2.forEach(async (row) => {
              this.txtCloseMasterKey = row.CLOSING_PK;
              const dso = {
                type: "process",
                updpro: "LG_PRO_5070010_4",
                para: [this.txtCloseMasterKey],
              };
              const result = await this._dsoCall(dso, "process", false);
              if (result) {
                this.txtWHName = row.WH_NAME;
              }
            });
            setTimeout(() => {
              this.showNotification("success", this.$t("complete_release"));
              this.$refs.grdViewSearch.Clear();
              this.$refs.grdViewSearch.loadData();
            }, 2000);
          } else {
            this.showNotification("warning", this.$t("no_row_selected"));
          }
          break;
        case "btnYesLoading":
          // this.$refs.grdViewSearch.onSelectedData();
          const list = this.$refs.grdViewSearch.onSelectedData(); // property get sel row
          if (list != undefined) {
            if (list.length > 0) {
              list.forEach(async (row) => {
                this.txtPK = row.PK;
                this.txtStockDate = this.closeDate;
                this.txtCloseMasterKey = this.user.THR_ABEMP_PK;
                const dso = {
                  type: "process",
                  updpro: "LG_PRO_5070010_3",
                  para: [this.txtPK, this.txtStockDate, this.txtCloseMasterKey],
                };
                const result = await this._dsoCall(dso, "process", false);
                if (result) {
                  this.txtWHName = row.WH_NAME;
                }
              });
              setTimeout(() => {
                this.showNotification("success", this.$t("complete_loading"));
                this.$refs.grdViewSearch.Clear();
                this.$refs.grdViewSearch.loadData();
              }, 3000);
            } else {
              this.showNotification("warning", this.$t("no_row_selected"));
            }
          }

          break;
        case "searchD":
          this.$refs.grdViewDetail.loadData();
          break;
        case "loading":
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_to_loading")
          );
          break;
        case "release":
          this.$refs.confirmDialog2.showConfirm(
            this.$t("do_you_want_to_release")
          );

          break;
      }
    },
    async getDataList() {
      //
      this.lstCompany = await this._dsoCall(
        {
          type: "list",
          selpro: "LG_SEL_5070010_COMPANY",
          para: [this.user.PK],
        },
        "select",
        false
      );

      this.lstStorage = await this._dsoCall(
        {
          type: "list",
          selpro: "LG_SEL_5070010_STORAGE",
          para: [this.itemCompany],
        },
        "select",
        false
      );

      this.lstWH = await this._dsoCall(
        {
          type: "list",
          selpro: "LG_SEL_5070010_WH",
          para: [this.itemStorage, this.user.PK, this.itemCompany],
        },
        "select",
        false
      );
    },
    initHeaderGrd() {
      this.headerGrdSearch = [
        {
          dataField: "WH_ID",
          caption: this.$t("wh_id"),
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "WH_NAME",
          caption: this.$t("wh_name"),
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "STOCK_DT",
          caption: this.$t("stock_dt"),
          allowEditing: false,
          visible: true,
          dataType: "date",
        },
        {
          dataField: "PK",
          caption: this.$t("pk"),
          allowEditing: false,
          visible: false,
        },
        {
          dataField: "CLOSING_PK",
          caption: this.$t("closing_pk"),
          allowEditing: false,
          visible: false,
        },
        {
          dataField: "CHARGER",
          caption: this.$t("charger"),
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "CLOSE_TIME",
          caption: this.$t("close_time"),
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "ITEMS",
          caption: this.$t("items"),
          allowEditing: false,
          visible: true,
        },
      ];

      this.headerGrdDetail = [
        {
          dataField: "ITEM_PK",
          caption: this.$t("item_pk"),
          allowEditing: true,
          visible: true,
        },
        {
          dataField: "ITEM_CODE",
          caption: this.$t("item_code"),
          allowEditing: true,
          visible: true,
        },
        {
          dataField: "ITEM_NAME",
          caption: this.$t("item_name"),
          allowEditing: true,
          visible: true,
        },
        {
          dataField: "UOM",
          caption: this.$t("uom"),
          allowEditing: true,
          visible: true,
        },
        {
          dataField: "PO_NO",
          caption: this.$t("po_no"),
          allowEditing: true,
          visible: true,
        },
        {
          dataField: "LOT_NO",
          caption: this.$t("lot_no"),
          allowEditing: true,
          visible: true,
        },
        {
          dataField: "BEGIN_QTY",
          caption: this.$t("begin_qty"),
          allowEditing: true,
          visible: true,
        },
        {
          dataField: "BEGIN_AMOUNT",
          caption: this.$t("begin_amount"),
          allowEditing: true,
          visible: true,
        },
        {
          dataField: "IN_QTY",
          caption: this.$t("in_qty"),
          allowEditing: true,
          visible: true,
        },
        {
          dataField: "IN_AMOUNT",
          caption: this.$t("in_amount"),
          allowEditing: true,
          visible: true,
        },
        {
          dataField: "OUT_QTY",
          caption: this.$t("out_qty"),
          allowEditing: true,
          visible: true,
        },
        {
          dataField: "OUT_AMOUNT",
          caption: this.$t("out_amount"),
          allowEditing: true,
          visible: true,
        },
        {
          dataField: "END_QTY",
          caption: this.$t("end_qty"),
          allowEditing: true,
          visible: true,
        },
        {
          dataField: "END_AMOUNT",
          caption: this.$t("end_amount"),
          allowEditing: true,
          visible: true,
        },
        {
          dataField: "PO_QTY",
          caption: this.$t("po_qty"),
          allowEditing: true,
          visible: true,
        },
        {
          dataField: "DETAIL_PK",
          caption: this.$t("detail_pk"),
          allowEditing: true,
          visible: true,
        },
        {
          dataField: "MASTER_PK",
          caption: this.$t("master_pk"),
          allowEditing: true,
          visible: true,
        },
      ];
    },
  },
};
</script>
