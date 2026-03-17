<template>
  <DefaultLayout
    ref="masterLayout"
    :title-detail="$t('user_mapping')"
    @onHideDetail="hideMasterLayoutDetail"
  >
    <template v-slot:masterAction>
      <v-row :disabled="isProcessing">
        <v-spacer></v-spacer>
        <BaseButton
          icon_type="search"
          :btn_text="$t('search')"
          @onclick="masterSearch"
        />
        <BaseButton
          icon_type="add_new"
          :btn_text="$t('add_new')"
          @onclick="masterAddNew"
        />
        <BaseButton
          icon_type="update"
          :btn_text="$t('update')"
          @onclick="masterUpdate"
        />
        <BaseButton
          icon_type="print"
          :btn_text="$t('print')"
          @onclick="masterPrint"
        />
      </v-row>
    </template>

    <template v-slot:masterFillter>
      <v-row :disabled="isProcessing">
        <Col14Layout>
          <BaseInput v-model="fUserName" :label="$t('user_name')" @keyPressEnter="masterSearch" />
        </Col14Layout>
        <Col14Layout>
          <BaseInput v-model="fUserID" :label="$t('user_id')" @keyPressEnter="masterSearch" />
        </Col14Layout>
        <Col14Layout>
          <BaseInput v-model="fBizCenter" :label="$t('bizcenter')" @keyPressEnter="masterSearch" />
        </Col14Layout>
        <Col14Layout>
          <BaseInput v-model="fCompany" :label="$t('company')" @keyPressEnter="masterSearch" />
        </Col14Layout>
      </v-row>
    </template>

    <template v-slot:masterBody="{ DataLayout }">
      <DataGridView
        ref="grdMaster"
        :header="[
          {
            dataField: 'PK',
            caption: $t('user_pk'),
            allowEditing: false,
            visible: false,
          },
          {
            dataField: 'USER_NAME',
            caption: $t('user_name'),
            allowEditing: false,
            allowMerge: true,
          },
          {
            dataField: 'USER_ID',
            caption: $t('user_id'),
            allowEditing: false,
            allowMerge: true,
          },
          {
            dataField: 'TCO_BUSPARTNER_NM',
            caption: $t('company'),
            allowEditing: false,
            allowMerge: true,
          },
          {
            dataField: 'TCO_BUSPLACE_NM',
            caption: $t('biz_center'),
            allowEditing: false,
          },
        ]"
        sel_procedure="CW_SEL_CS10050_1_NOCACHE"
        :filter_paras="[fUserName, fUserID, fBizCenter, fCompany]"
        :max_height="DataLayout.masterBodyHeight"
        @is_process="isProcessing = $event"
        @cellDblClickData="masterCellDblClickData"
      />
    </template>

    <template v-slot:detailContent="{ DataLayout }">
      <v-row :disabled="isProcessing">
        <Col26Layout>
          <BaseInput
            v-model="masterData.USER_ID"
            :label="$t('user_id')"
            readonly
          />
        </Col26Layout>
        <Col26Layout>
          <BaseInput
            v-model="masterData.USER_NAME"
            :label="$t('user_name')"
            readonly
          />
        </Col26Layout>

        <Col26Layout>
          <v-row>
            <v-spacer></v-spacer>
            <BaseButton
              icon_type="add_new"
              :btn_text="$t('biz_center')"
              @onclick="detailAddNew"
            />
            <BaseButton
              icon_type="delete"
              :btn_text="$t('delete')"
              @onclick="detailDelete"
            />
            <BaseButton
              icon_type="save"
              :btn_text="$t('save')"
              @onclick="detailSave"
            />
          </v-row>
        </Col26Layout>
      </v-row>
    </template>

    <template v-slot:detailData="{ DataLayout }">
      <DataGridView
        ref="grdDetail"
        :header="[
          {
            dataField: 'TCO_BUSPARTNER_NM',
            caption: $t('company'),
            allowEditing: false,
          },
          {
            dataField: 'TCO_BUSPLACE_NM',
            caption: $t('biz_center'),
            allowEditing: false,
          },
          {
            dataField: 'PK',
            caption: $t('pk'),
            visible: false,
          },
          {
            dataField: 'TCO_COMPANY_PK',
            caption: $t('tco_company_pk'),
            visible: false,
          },
          {
            dataField: 'TCO_BUSPLACE_PK',
            caption: $t('tco_busplace_pk'),
            visible: false,
          },
          {
            dataField: 'TES_USER_PK',
            caption: $t('tes_user_pk'),
            visible: false,
          },
          {
            dataField: 'USER_ID',
            caption: $t('user_id'),
            visible: false,
          },
        ]"
        :filter_paras="[masterData.PK]"
        sel_procedure="CW_SEL_CS10050_2_NOCACHE"
        upd_procedure="CW_UPD_CS10050_2"
        :update_paras="[
          'PK',
          'TCO_COMPANY_PK',
          'TCO_BUSPLACE_PK',
          'TES_USER_PK',
          'USER_ID',
        ]"
        :max_height="DataLayout.windowHeight * 0.4"
        @is_process="isProcessing = $event"
        :default_value="{
          TES_USER_PK: masterData.PK,
          USER_ID: masterData.USER_ID,
        }"
      />
    </template>

    <Modal ref="userModal" width="800px" mode="No" :title="$t('user')">
      <template v-slot:body>
        <v-row>
          <v-spacer></v-spacer>
          <BaseButton
            icon_type="search"
            :btn_text="$t('search')"
            @onclick="$refs.grdUser.loadData()"
          />
        </v-row>
        <v-row>
          <v-col cols="6">
            <BaseInput v-model="user_name" :label="$t('user_name')" @keyPressEnter="$refs.grdUser.loadData()"  />
          </v-col>
          <v-col cols="6">
            <BaseInput v-model="user_id" :label="$t('user_id')" @keyPressEnter="$refs.grdUser.loadData()" />
          </v-col>
        </v-row>
        <v-row style="margin-top: 20px">
          <v-col>
            <DataGridView
              ref="grdUser"
              :header="[
                {
                  dataField: 'PK',
                  caption: $t('pk'),
                  allowEditing: false,
                  visible: false,
                },
                {
                  dataField: 'USER_NAME',
                  caption: $t('user_name'),
                  allowEditing: false,
                },
                {
                  dataField: 'USER_ID',
                  caption: $t('user_id'),
                  allowEditing: false,
                },
                {
                  dataField: 'EMP_ID',
                  caption: $t('emp_id'),
                  allowEditing: false,
                },
              ]"
              sel_procedure="SYS_SEL_SYSE005_USER_ROLE_01"
              :filter_paras="[user_name, user_id]"
              :max_height="300"
              @is_process="isProcessing = $event"
              @cellDblClickData="userCellDblClickData"
            />
          </v-col>
        </v-row>
      </template>
    </Modal>

    <Modal
      ref="bizCenterModal"
      width="800px"
      :title="$t('biz_center')"
      @close="onAddBizCenter"
    >
      <template v-slot:body>
        <v-row>
          <v-spacer></v-spacer>
          <BaseButton
            icon_type="search"
            :btn_text="$t('search')"
            @onclick="$refs.grdBizCenter.loadData()"
          />
        </v-row>
        <v-row>
          <v-col cols="12">
            <BaseSelect
              :label="$t('company')"
              v-model="pCompanyPK"
              :lstData="lstCompany"
              item-text="TEXT"
              item-value="PK"
            />
          </v-col>
        </v-row>
        <v-row style="margin-top: 20px">
          <v-col>
            <DataGridView
              ref="grdBizCenter"
              :header="[
                {
                  dataField: 'TCO_BUSPARTNER_NM',
                  caption: $t('company'),
                  allowEditing: false,
                },
                {
                  dataField: 'TCO_BUSPLACE_NM',
                  caption: $t('biz_center'),
                  allowEditing: false,
                },
                {
                  dataField: 'TCO_COMPANY_PK',
                  caption: $t('tco_company_pk'),
                  allowEditing: false,
                  visible: false,
                },
                {
                  dataField: 'TCO_BUSPLACE_PK',
                  caption: $t('tco_busplace_pk'),
                  allowEditing: false,
                  visible: false,
                },
              ]"
              sel_procedure="CW_SEL_CS10050_3_NOCACHE"
              :filter_paras="[pCompanyPK]"
              :max_height="300"
              @is_process="isProcessing = $event"
              select_mode="Multiple"
            />
          </v-col>
        </v-row>
      </template>
    </Modal>
    <AlertDialog ref="alertDialog" />
  </DefaultLayout>
</template>
<script>
import DefaultLayout from "@/components/control/DefaultLayout";
import Col16Layout from "@/components/control/Col16Layout";
import Col26Layout from "@/components/control/Col26Layout";
import Col36Layout from "@/components/control/Col36Layout";
import Col14Layout from "@/components/control/Col14Layout";
import Col24Layout from "@/components/control/Col24Layout";
import AlertDialog from "@/components/dialog/AlertDialog";
import ConfirmDialog from "@/components/dialog/ConfirmDialog";

export default {
  layout: "default",
  middleware: "user",
  components: {
    DefaultLayout,
    Col16Layout,
    Col26Layout,
    Col36Layout,
    Col14Layout,
    Col24Layout,
    AlertDialog,
    ConfirmDialog,
  },

  data: () => ({
    fUserName: null,
    fUserID: null,
    fBizCenter: null,
    fCompany: null,

    masterData: {
      PK: null,
      USER_ID: null,
      USER_NAME: null,
    },

    user_name: null,
    user_id: null,

    lstCompany: [],
    pCompanyPK: null,
  }),

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
  },

  mounted() {
    this.loadCompany();
  },
  methods: {
    hideMasterLayoutDetail(val) {
      //if (val == true) {
      this.masterSearch();
      // }
    },
    masterSearch() {
      this.$refs.grdMaster.loadData();
    },
    masterAddNew() {
      this.user_name = this.fUserName;
      this.user_id = this.fUserID;
      this.$refs.userModal.show();

      this.$nextTick(() => {
        this.$refs.grdUser.Clear();
      });
    },

    userCellDblClickData(data) {
      if (this.$refs.grdUser.getSelectRowsData().length > 0) {
        let row = this.$refs.grdUser.getSelectRowsData()[0];

        this.$refs.masterLayout.showDetail();

        this.$nextTick(() => {
          this.masterData.PK = row.PK;
          this.masterData.USER_ID = row.USER_ID;
          this.masterData.USER_NAME = row.USER_NAME;
          this.$refs.grdDetail.Clear();
          this.$refs.grdUser.Clear();
          this.onControl();
        });

        this.$refs.userModal.hide();
      }
    },
    masterUpdate() {
      if (this.$refs.grdMaster.getSelectRowsData().length > 0) {
        let row = this.$refs.grdMaster.getSelectRowsData()[0];

        this.$refs.masterLayout.showDetail();

        this.$nextTick(() => {
          this.masterData.PK = row.PK;
          this.masterData.USER_ID = row.USER_ID;
          this.masterData.USER_NAME = row.USER_NAME;
          this.$refs.grdDetail.Clear();
          this.onControl();
        });
      }
    },
    masterPrint() {
      this.$refs.grdMaster.exportToExcelDefault();
    },
    masterCellDblClickData() {
      this.masterUpdate();
    },

    onControl() {
      this.$refs.grdDetail.loadData();
    },
    detailDelete() {
      this.$refs.grdDetail.deleteRows();
    },

    detailSave() {
      this.$refs.grdDetail.saveData();
    },

    detailAddNew() {
      this.$refs.bizCenterModal.show();
    },

    async loadCompany() {
      this.isProcessing = true;
      let param = [this.user.PK];
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: param,
      };
      this.lstCompany = await this._dsoCall(dso, "select", false);

      if (this.lstCompany.length > 0) {
        this.pCompanyPK = this.lstCompany[0].PK;
      }
    },

    onAddBizCenter(val) {
      if (val == true) {
        if (this.$refs.grdBizCenter.getSelectRowsData().length > 0) {
          let self = this;
          let mesg = "";
          let count = 0;

          this.$refs.grdBizCenter.getSelectRowsData().forEach((entry) => {
            let idx = self.$refs.grdDetail
              .getDataSource()
              .findIndex((d) => d["TCO_BUSPLACE_PK"] == entry.TCO_BUSPLACE_PK);

            if (idx >= 0) {
              count = count + 1;
              mesg = mesg + " - " + entry.TCO_BUSPLACE_NM;
            } else {
              self.$refs.grdDetail.addRowStruct({
                PK: "",

                TCO_BUSPARTNER_NM: entry.TCO_BUSPARTNER_NM,
                TCO_BUSPLACE_NM: entry.TCO_BUSPLACE_NM,
                TCO_COMPANY_PK: entry.TCO_COMPANY_PK,
                TCO_BUSPLACE_PK: entry.TCO_BUSPLACE_PK,
              });
            }
          });

          this.$refs.grdBizCenter.Clear();

          if (count > 0) {
            this.$refs.alertDialog.showAlert(
              "warning",
              "warning",
              this.$t("can_not_add") + " : (" + count + ") " + mesg
            );
          }
        }
      }
    },
  },
};
</script>
