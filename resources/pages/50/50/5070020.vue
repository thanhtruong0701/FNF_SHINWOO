// form 5070020
<template>
  <v-container fluid v-resize="onResize" class="pa-2">
    <v-row dense v-show="showRowOne">
      <v-col>
        <v-row dense>
          <v-col md="1">
            <BaseButton
              btn_type="icon"
              :icon_type="showRowTwo ? 'down' : 'up'"
              :btn_text="showRowTwo ? $t('show') : $t('hide')"
              @onclick="funcShowRowTwo()"
            />
          </v-col>
          <v-col md="2">
            <BaseSelect
              :label="$t('company')"
              v-model="itemCompany1"
              :lstData="lstCompany1"
              item-text="NM"
              item-value="PK"
            />
          </v-col>
          <v-col md="2">
            <BaseDatePicker v-model="fromDate1" :label="$t('from_dt')" start />
          </v-col>
          &nbsp;~&nbsp;
          <v-col md="2">
            <BaseDatePicker v-model="toDate1" :label="$t('to_dt')" end />
          </v-col>
          <v-col md="2">
            <BaseSelect
              :label="$t('w_h')"
              v-model="itemWH1"
              :lstData="lstWH1"
              item-text="WH_NAME"
              item-value="PK"
              :text_all="$t('all')"
            />
          </v-col>
          <v-col md="1">
            <div class="d-flex justify-center">
              <BaseButton
                icon_type="search"
                :btn_text="$t('search')"
                :disabled="isProcessing"
                @onclick="onClick('searchUnlocked')"
              />
            </div>
          </v-col>
          <v-col md="1">
            <div class="d-flex justify-center">
              <BaseButton
                icon_type="lock"
                :btn_text="$t('lock')"
                :disabled="isProcessing"
                @onclick="onClick('lock')"
              >
              </BaseButton>
            </div>
          </v-col>
        </v-row>
        <v-row dense>
          <BaseGridView
            ref="grdViewUnlocked"
            :headertype="1"
            :multiselect="true"
            :height="limitHeightGrd"
            :header="headerGrdViewUnlocked"
            :selectionmode="'checkbox'"
            :autocheckbox="false"
            sel_procedure="LG_SEL_5070020_1_NOCACHE"
            :filter_paras="[
              this.fromDate1,
              this.toDate1,
              this.itemWH1,
              this.itemCompany1,
              this.user.PK,
            ]"
          >
          </BaseGridView>
        </v-row>
      </v-col>
    </v-row>
    <v-row dense v-show="showRowTwo">
      <v-col>
        <v-row dense>
          <v-col md="1">
            <BaseButton
              btn_type="icon"
              :icon_type="showRowOne ? 'up' : 'down'"
              :btn_text="showRowOne ? $t('hide') : $t('show')"
              @onclick="funcShowRowOne()"
            />
          </v-col>
          <v-col md="2">
            <BaseSelect
              :label="$t('company')"
              v-model="itemCompany2"
              :lstData="lstCompany2"
              item-text="NM"
              item-value="PK"
            />
          </v-col>
           <v-col md="2">
            <BaseDatePicker v-model="fromDate2" :label="$t('from_dt')" start />
          </v-col>
          &nbsp;~&nbsp;
          <v-col md="2">
            <BaseDatePicker v-model="toDate2" :label="$t('to_dt')" end />
          </v-col>
          <v-col md="2">
            <BaseSelect
              :label="$t('w_h')"
              v-model="itemWH2"
              :lstData="lstWH2"
              item-text="WH_NAME"
              item-value="PK"
              :text_all="$t('all')"
            />
          </v-col>
          <v-col md="1">
            <div class="d-flex justify-center">
              <BaseButton
                icon_type="search"
                :btn_text="$t('search')"
                :disabled="isProcessing"
                @onclick="onClick('searchLocked')"
              >
              </BaseButton>
            </div>
          </v-col>
          <v-col md="1">
            <div class="d-flex justify-center">
              <BaseButton
                icon_type="lock_open"
                :btn_text="$t('cancel')"
                :disabled="isProcessing"
                @onclick="onClick('cancel')"
              />
            </div>
          </v-col>
        </v-row>
        <v-row dense>
          <BaseGridView
            ref="grdViewLocked"
            :headertype="1"
            :multiselect="true"
            :height="limitHeightGrd"
            :header="headerGrdViewLocked"
            :selectionmode="'singlerow'"
            sel_procedure="LG_SEL_5070020_2_NOCACHE"
            :filter_paras="[
              this.fromDate2,
              this.toDate2,
              this.itemWH2,
              this.itemCompany2,
              this.user.PK,
            ]"
          >
          </BaseGridView>
        </v-row>
      </v-col>
    </v-row>
    <ConfirmDialog
      ref="confirmDialog"
      @onConfirm="onClick('btnYesCancel')"
    ></ConfirmDialog>
  </v-container>
</template>

<script>
import ConfirmDialog from "@/components/dialog/ConfirmDialog";

export default {
  layout: "default",
  middleware: "user",
  props: ["paras"],

  components: { ConfirmDialog },

  data: () => ({
    showRowOne: true,
    showRowTwo: true,
    itemCompany1: "",
    lstCompany1: [],
    fromDate1: "",
    toDate1: "",
    fromDate2: "",
    toDate2: "",
    itemWH1: "",
    lstWH1: [],
    itemWH2: "",
    lstWH2: [],
    txtStorage: "",
    txtAuthority_type: "CLOSE_WH",
    txtWH_Type: "",
    headerGrdViewUnlocked: [],
    headerGrdViewLocked: [],
    limitHeightGrd: 0,
  }),
  async created() {
    await this.getDataList();
    this.initHeightGrd();
    this.initHeader();
  },
  watch: {},
  mounted() {},
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
  },
  methods: {
    initHeightGrd() {
      if (this.windowHeight <= 768) {
        this.limitHeightGrd = this.windowHeight * 0.56;
      } else {
        this.limitHeightGrd = this.windowHeight * 0.4;
      }
    },
    async onClick(action) {
      switch (action) {
        case "searchUnlocked":
          this.$refs.grdViewUnlocked.Clear();
          this.$refs.grdViewUnlocked.loadData();
          break;
        case "searchLocked":
          this.$refs.grdViewLocked.Clear();
          this.$refs.grdViewLocked.loadData();
          break;
        case "lock":
          let data = this.$refs.grdViewUnlocked.onSelectedData();
          if (data != undefined) {
            if (data.length > 0) {
              let arrPK = "";
              data.forEach(async (row) => {
                arrPK += row.PK + ",";
              });
              arrPK = arrPK.substring(0, arrPK.length - 1);
              const dso = {
                type: "process",
                updpro: "LG_PRO_5070020_1",
                para: [arrPK, this.user.USER_ID],
              };
              const result = await this._dsoCall(dso, "process", false);
              if (result) {
                this.$refs.grdViewUnlocked.Clear();
                this.$refs.grdViewLocked.Clear();
                this.$refs.grdViewUnlocked.loadData();
                this.$refs.grdViewLocked.loadData();
                this.showNotification("success", this.$t("locked"));
              }
            } else {
              // this.showNotification(
              //   "warning",
              //   this.$t("you_must_select_one_slit")
              // );
            }
          } else {
            // this.showNotification(
            //   "warning",
            //   this.$t("you_must_select_one_slit")
            // );
          }

          break;
        case "cancel":
          let test = this.$refs.grdViewLocked.getSelectedRows();
          if (test.length > 0) {
            this.$refs.confirmDialog.showConfirm(
              this.$t("do_you_want_to_cancel")
            );
          } else {
            this.showNotification(
              "warning",
              this.$t("you_must_select_one_slit")
            );
          }

          break;
        case "btnYesCancel":
          let data2 = this.$refs.grdViewLocked.getSelectedRows();
          if (data2.length > 0) {
            const dso = {
              type: "process",
              updpro: "LG_PRO_5070020_2",
              para: [data2[0].PK, this.user.USER_ID],
            };
            const result = await this._dsoCall(dso, "process", false);
            if (result) {
              this.$refs.grdViewUnlocked.Clear();
              this.$refs.grdViewLocked.Clear();
              this.$refs.grdViewUnlocked.loadData();
              this.$refs.grdViewLocked.loadData();
              this.showNotification("success", this.$t("unlocked"));
            }
          } else {
            this.showNotification(
              "warning",
              this.$t("you_must_select_one_slit")
            );
          }
          break;
      }
    },
    funcShowRowOne() {
      this.showRowOne = !this.showRowOne;
      if (this.showRowOne) {
        this.limitHeightGrd = this.windowHeight * 0.4;
      } else {
        this.limitHeightGrd = this.windowHeight * 0.805;
      }
    },
    funcShowRowTwo() {
      this.showRowTwo = !this.showRowTwo;
      if (this.showRowTwo) {
        this.limitHeightGrd = this.windowHeight * 0.4;
      } else {
        this.limitHeightGrd = this.windowHeight * 0.805;
      }
    },
    async getDataList() {
      this.lstCompany1 = await this._dsoCall(
        {
          type: "list",
          selpro: "LG_SEL_5070020_COMPANY",
          para: [this.user.PK],
        },
        "select",
        false
      );
      this.lstCompany2 = await this._dsoCall(
        {
          type: "list",
          selpro: "LG_SEL_5070020_COMPANY",
          para: [this.user.PK],
        },
        "select",
        false
      );
      this.lstWH1 = await this._dsoCall(
        {
          type: "list",
          selpro: "LG_SEL_5070020_WH",
          para: [
            this.txtStorage,
            this.user.PK,
            this.txtAuthority_type,
            this.txtWH_Type,
            this.itemCompany1,
          ],
        },
        "select",
        false
      );
      this.lstWH2 = await this._dsoCall(
        {
          type: "list",
          selpro: "LG_SEL_5070020_WH",
          para: [
            this.txtStorage,
            this.user.PK,
            this.txtAuthority_type,
            this.txtWH_Type,
            this.itemCompany1,
          ],
        },
        "select",
        false
      );
    },
    initHeader() {
      // dataType: "date",
      this.headerGrdViewUnlocked = [
        {
          dataField: "PK",
          caption: this.$t("pk"),
          allowEditing: false,
          visible: false,
        },
        {
          dataField: "STOCK_DATE",
          caption: this.$t("stock_date"),
          dataType: "date",
          width:120,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "WH_ID",
          caption: this.$t("wh_id"),
          width:100,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "WH_NAME",
          caption: this.$t("wh_name"),
          width:350,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "LOC_ID",
          caption: this.$t("loc_id"),
          width:200,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "FULL_NAME",
          caption: this.$t("full_name"),
          width:200,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "DESCRIPTION",
          caption: this.$t("remark"),
          width:700,
          allowEditing: false,
          visible: true,
        },
      ];

      this.headerGrdViewLocked = [
        {
          dataField: "PK",
          caption: this.$t("pk"),
          allowEditing: false,
          visible: false,
        },
        {
          dataField: "STOCK_DATE",
          caption: this.$t("stock_date"),
          width:150,
          dataType: "date",
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "WH_ID",
          caption: this.$t("wh_id"),
          width:100,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "WH_NAME",
          caption: this.$t("wh_name"),
          width:350,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "LOC_ID",
          caption: this.$t("loc_id"),
          width:200,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "FULL_NAME",
          caption: this.$t("full_name"),
          width:200,
          allowEditing: false,
          visible: true,
        },
        {
          dataField: "DESCRIPTION",
          caption: this.$t("remark"),
          width:700,
          allowEditing: false,
          visible: true,
        },
      ];
    },
  },
};
</script>

<style>
</style>
